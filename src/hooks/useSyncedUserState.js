import { useEffect, useRef, useState } from "react"
import { doc, onSnapshot, setDoc } from "firebase/firestore"
import { auth, db } from "../firebase"

export function useSyncedUserState(key, defaultValue) {
  const [value, setValue] = useState(() => {
    const raw = localStorage.getItem(key)
    if (raw !== null) {
      try {
        return JSON.parse(raw)
      } catch {
        return raw
      }
    }
    return defaultValue
  })
  const [hydrated, setHydrated] = useState(false)
  const lastSavedRef = useRef("")

  useEffect(() => {
    const user = auth.currentUser
    if (!user) {
      setHydrated(true)
      return
    }

    const userDocRef = doc(db, "users", user.uid, "app", "studybloom")
    const unsubscribe = onSnapshot(userDocRef, async (snapshot) => {
      const cloudValue = snapshot.data()?.[key]
      const localRaw = localStorage.getItem(key)

      if (cloudValue !== undefined) {
        setValue(cloudValue)
        localStorage.setItem(key, JSON.stringify(cloudValue))
        lastSavedRef.current = JSON.stringify(cloudValue)
      } else {
        let migrationValue = defaultValue
        if (localRaw !== null) {
          try {
            migrationValue = JSON.parse(localRaw)
          } catch {
            migrationValue = localRaw
          }
        }
        setValue(migrationValue)
        await setDoc(userDocRef, { [key]: migrationValue }, { merge: true })
        lastSavedRef.current = JSON.stringify(migrationValue)
      }

      setHydrated(true)
    })

    return () => unsubscribe()
  }, [key, defaultValue])

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value))
    if (!hydrated) return

    const user = auth.currentUser
    if (!user) return

    const serialized = JSON.stringify(value)
    if (serialized === lastSavedRef.current) return

    lastSavedRef.current = serialized
    const userDocRef = doc(db, "users", user.uid, "app", "studybloom")
    setDoc(userDocRef, { [key]: value }, { merge: true })
  }, [key, value, hydrated])

  return [value, setValue, hydrated]
}
