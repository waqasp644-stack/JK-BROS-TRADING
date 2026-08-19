import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";

import { auth } from "../firebase";

export const registerUser = async (email, password) => {
  if (!auth) {
    throw new Error("Firebase is not configured.");
  }

  return createUserWithEmailAndPassword(auth, email, password);
};

export const loginUser = async (email, password) => {
  if (!auth) {
    throw new Error("Firebase is not configured.");
  }

  return signInWithEmailAndPassword(auth, email, password);
};

export const logoutUser = async () => {
  if (!auth) {
    throw new Error("Firebase is not configured.");
  }

  return signOut(auth);
};