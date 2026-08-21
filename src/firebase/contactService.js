// src/firebase/contactService.js
// Handles writing contact form submissions to Firestore.

import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "./config";

/**
 * Saves a contact form submission to the "contactMessages" collection.
 * @param {{ name: string, email: string, phone: string, subject: string, message: string }} formData
 */
export async function submitContactForm(formData) {
  const { name, email, phone, subject, message } = formData;

  const docRef = await addDoc(collection(db, "contactMessages"), {
    name,
    email,
    phone,
    subject,
    message,
    createdAt: serverTimestamp(),
  });

  return docRef.id;
}
