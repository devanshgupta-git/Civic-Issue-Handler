// src/context/AuthContext.jsx
import { createContext, useContext, useEffect, useState } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
  setPersistence,
  browserLocalPersistence,
} from "firebase/auth";
import {
  doc, setDoc, getDocs, collection, query, where, serverTimestamp
} from "firebase/firestore";
import { auth, db } from "../firebase";

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

// helpers
const isEmail = (v) => /\S+@\S+\.\S+/.test(v);
const normalizeMobile = (v) => String(v || "").replace(/\D/g, "").slice(-10); // keep last 10 digits

export function AuthProvider({ children }) {   // ⬅️ named export
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Create account and store profile in Firestore
  const signup = async ({ fullName, mobile, email, password }) => {
    // normalize inputs
    const cleanMobile = normalizeMobile(mobile);
    const cleanEmail = String(email || "").toLowerCase().trim();

    // create auth user
    const cred = await createUserWithEmailAndPassword(auth, cleanEmail, password);

    // set displayName for convenience
    if (fullName) {
      await updateProfile(cred.user, { displayName: fullName });
    }

    // store profile
    await setDoc(doc(db, "users", cred.user.uid), {
      uid: cred.user.uid,
      fullName: fullName || "",
      mobile: cleanMobile,
      email: cleanEmail,
      createdAt: serverTimestamp(),
    });

    return cred.user;
  };

  // Login with EMAIL or MOBILE + password
  const login = async ({ identifier, password }) => {
    if (!identifier) throw new Error("Enter email or mobile.");
    const raw = String(identifier).trim();
    let emailToUse = raw;

    if (!isEmail(raw)) {
      // treat as mobile: look up the user by mobile -> get email
      const mobile = normalizeMobile(raw);
      const q = query(collection(db, "users"), where("mobile", "==", mobile));
      const snap = await getDocs(q);
      if (snap.empty) {
        throw new Error("No account found with that mobile number.");
      }
      const userDoc = snap.docs[0].data();
      emailToUse = userDoc.email;
    }

    return signInWithEmailAndPassword(auth, emailToUse, password);
  };

  const logout = () => signOut(auth);

  useEffect(() => {
    // keep users signed in across refreshes
    setPersistence(auth, browserLocalPersistence).catch(() => {});

    const unsub = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user || null);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  const value = { currentUser, signup, login, logout };
  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

// also export default for flexibility (works with either import style)
export default AuthProvider;
