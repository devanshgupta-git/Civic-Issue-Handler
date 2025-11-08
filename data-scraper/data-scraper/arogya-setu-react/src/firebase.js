// src/firebase.js (debug version)
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const cfg = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
  authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID,
  storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.REACT_APP_FIREBASE_APP_ID,
};

// print only small bits so we don't leak full keys
console.log("🔥 Firebase config (apiKey last 8 chars):", {
  apiKeyEnds: cfg.apiKey ? cfg.apiKey.slice(-8) : null,
  authDomain: cfg.authDomain,
  projectId: cfg.projectId,
  appId: cfg.appId,
});

if (!cfg.apiKey || !cfg.authDomain || !cfg.projectId) {
  // this will show up in the browser console (not terminal)
  console.error("Firebase config missing — check .env and restart dev server");
}

const app = initializeApp(cfg);
export const auth = getAuth(app);
export const db = getFirestore(app);
