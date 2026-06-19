import { initializeApp } from "firebase/app"
import { getAuth } from "firebase/auth"
import { initializeFirestore, persistentLocalCache, persistentMultipleTabManager } from "firebase/firestore"

const firebaseConfig = {
  apiKey: "AIzaSyANMM_rVgh7Mdu09hMvF-snV1vnj8D7VRE",
  authDomain: "studybloom-3fadd.firebaseapp.com",
  projectId: "studybloom-3fadd",
  storageBucket: "studybloom-3fadd.firebasestorage.app",
  messagingSenderId: "684385691497",
  appId: "1:684385691497:web:dcd33d17610ca8fe1d3ff8",
}

const app = initializeApp(firebaseConfig)

export const auth = getAuth(app)

// FIX: Use initializeFirestore with persistentLocalCache instead of getFirestore().
//
// getFirestore() gives you memory-only cache. That means every new browser tab,
// every new device, every hard refresh does a full cold network round-trip to
// Firestore before onSnapshot fires. This is why Edge (fresh session) is slow
// and shows stale/default values while the network responds.
//
// persistentLocalCache stores Firestore data in IndexedDB so:
//   - onSnapshot fires INSTANTLY from cache on every page load
//   - The UI shows real data immediately, then updates if the server has changes
//   - Works offline — the app still functions without internet
//   - persistentMultipleTabManager keeps multiple tabs in sync via a shared lock
//
// This is the single biggest improvement for cross-browser perceived performance.
export const db = initializeFirestore(app, {
  localCache: persistentLocalCache({
    tabManager: persistentMultipleTabManager(),
  }),
})