import { initializeApp } from "firebase/app"

import { getAuth } from "firebase/auth"

import { getFirestore } from "firebase/firestore"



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

export const db = getFirestore(app)