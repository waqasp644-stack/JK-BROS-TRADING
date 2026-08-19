import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAVtVsAdopMHpD6xT2VuR74RAWjDOsLcZU",
  authDomain: "jk-bros-trading.firebaseapp.com",
  projectId: "jk-bros-trading",
  storageBucket: "jk-bros-trading.firebasestorage.app",
  messagingSenderId: "900312726458",
  appId: "1:900312726458:web:4900655d2e049c7a573b83",
  measurementId: "G-FFET3RQHMS"
};

// Agar app pehle se initialize hai to wahi use karein, warna naya initialize karein
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;