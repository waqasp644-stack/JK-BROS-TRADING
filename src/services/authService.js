import { auth, googleProvider } from "../firebase"; // Verify file path
import { signInWithPopup } from "firebase/auth";

export const loginWithGoogle = async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    return result.user;
  } catch (error) {
    console.error("Google Auth Error:", error.code, error.message);
    throw error;
  }
};