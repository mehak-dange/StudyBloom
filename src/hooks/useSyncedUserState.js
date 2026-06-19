import { useEffect, useRef, useState } from "react"
import { doc, onSnapshot, setDoc } from "firebase/firestore"
import { onAuthStateChanged } from "firebase/auth"
import { auth, db } from "../firebase"

// ─── Shared auth state ────────────────────────────────────────────────────────
// ROOT CAUSE FIX: Previously every useSyncedUserState call created its own
// onAuthStateChanged listener. A Dashboard with 4 keys = 4 auth listeners, each
// resolving at slightly different times, causing staggered hydration and making
// the slowest key gate the entire loading screen.
//
// Solution: one shared auth listener for the whole app. All hook instances
// subscribe to this shared state instead of each spawning their own listener.
// The first hook instance to mount starts the listener; it is torn down when the
// last instance unmounts.

let sharedUser = undefined           // undefined = not yet resolved; null = logged out
const authSubscribers = new Set()    // callbacks from every active hook instance
let authUnsubscribe = null           // the single Firebase auth unsubscribe fn
let instanceCount = 0                // how many hook instances are currently mounted

function subscribeToAuth(callback) {
  authSubscribers.add(callback)
  instanceCount++

  // Deliver current state immediately if auth has already resolved.
  if (sharedUser !== undefined) {
    callback(sharedUser)
  }

  // Start the real Firebase listener only for the very first subscriber.
  if (!authUnsubscribe) {
    authUnsubscribe = onAuthStateChanged(auth, (user) => {
      sharedUser = user
      authSubscribers.forEach((cb) => cb(user))
    })
  }

  return function unsubscribe() {
    authSubscribers.delete(callback)
    instanceCount--
    // Tear down the Firebase listener only when every hook instance has unmounted.
    if (instanceCount === 0 && authUnsubscribe) {
      authUnsubscribe()
      authUnsubscribe = null
      sharedUser = undefined // reset so next mount starts fresh
    }
  }
}
// ─────────────────────────────────────────────────────────────────────────────

export function useSyncedUserState(key, defaultValue) {
  // Initialise from localStorage immediately — the UI gets real-looking data
  // on the very first render with zero async waiting. Firestore will overwrite
  // this with fresh cloud data once the snapshot arrives.
  const [value, setValue] = useState(() => {
    const raw = localStorage.getItem(key)
    if (raw !== null) {
      try { return JSON.parse(raw) } catch { return raw }
    }
    return defaultValue
  })

  // hydrated means: we have received at least one Firestore snapshot (or
  // confirmed the user is logged out). Components use this to decide whether
  // to show a skeleton in place of a specific section, not block the whole page.
  const [hydrated, setHydrated] = useState(false)

  const lastSavedRef = useRef("")

  useEffect(() => {
    let firestoreUnsub = null
    let isWriting = false

    const authUnsub = subscribeToAuth((user) => {
      // Clean up any previous Firestore listener when the user changes.
      if (firestoreUnsub) {
        firestoreUnsub()
        firestoreUnsub = null
      }

      if (!user) {
        setHydrated(true)
        return
      }

      const userDocRef = doc(db, "users", user.uid, "app", "studybloom")

      firestoreUnsub = onSnapshot(
        userDocRef,

        async (snapshot) => {
          // Skip data logic during our own writes, but always mark hydrated
          // so the UI is never permanently blocked by an echo snapshot.
          if (isWriting) {
            setHydrated(true)
            return
          }

          const cloudValue = snapshot.data()?.[key]

          if (cloudValue !== undefined) {
            // ── Cloud has real data for this key ──────────────────────────
            const serialized = JSON.stringify(cloudValue)
            if (serialized !== lastSavedRef.current) {
              lastSavedRef.current = serialized
              setValue(cloudValue)
              localStorage.setItem(key, serialized)
            }
            // If equal, this snapshot echoes our own write — no state update
            // needed, but we still fall through to setHydrated(true).

          } else if (!snapshot.metadata.fromCache) {
            // ── No cloud data AND this is a confirmed server response ─────
            //
            // ROOT CAUSE FIX for cross-browser data loss:
            // Previously, migration ran on EVERY snapshot where cloudValue was
            // undefined — including cache hits and the very first local snapshot
            // before the server responded. On a fresh browser (empty localStorage)
            // this wrote empty defaultValue arrays to Firestore, permanently
            // wiping real data that the server hadn't returned yet.
            //
            // Now: we only migrate after the server confirms there truly is no
            // data (fromCache === false). Cache snapshots are skipped entirely
            // — the real server snapshot always follows within milliseconds.

            const localRaw = localStorage.getItem(key)
            let migrationValue = defaultValue
            if (localRaw !== null) {
              try { migrationValue = JSON.parse(localRaw) } catch { migrationValue = localRaw }
            }

            setValue(migrationValue)
            const serialized = JSON.stringify(migrationValue)
            lastSavedRef.current = serialized
            localStorage.setItem(key, serialized)

            isWriting = true
            try {
              await setDoc(userDocRef, { [key]: migrationValue }, { merge: true })
            } catch (err) {
              console.error(`[useSyncedUserState] Migration write failed for "${key}":`, err)
            } finally {
              isWriting = false
            }
          }
          // If snapshot.metadata.fromCache && cloudValue === undefined:
          // We got a cache miss on a fresh browser. Don't migrate yet — wait
          // for the server snapshot which arrives right after.

          setHydrated(true)
        },

        (error) => {
          console.error(`[useSyncedUserState] Firestore error for "${key}":`, error)
          setHydrated(true)
        }
      )
    })

    return () => {
      authUnsub()
      if (firestoreUnsub) firestoreUnsub()
    }
  }, [key]) // eslint-disable-line react-hooks/exhaustive-deps

  // ── Write effect ────────────────────────────────────────────────────────────
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value))

    // Never write to Firestore before the initial load completes. Without this
    // guard, the default/localStorage value races against the Firestore read and
    // can overwrite real cloud data.
    if (!hydrated) return

    const user = auth.currentUser
    if (!user) return

    const serialized = JSON.stringify(value)
    if (serialized === lastSavedRef.current) return

    lastSavedRef.current = serialized
    const userDocRef = doc(db, "users", user.uid, "app", "studybloom")

    setDoc(userDocRef, { [key]: value }, { merge: true })
      .catch((err) => {
        console.error(`[useSyncedUserState] Write failed for "${key}":`, err)
      })
  }, [key, value, hydrated])

  return [value, setValue, hydrated]
}