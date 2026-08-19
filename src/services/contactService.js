import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db, firebaseReady } from '../firebase/config';

export async function saveContactMessage(message) {
  if (!firebaseReady) return { id: `LOCAL-${Date.now()}` };
  const ref = await addDoc(collection(db, 'messages'), { ...message, createdAt: serverTimestamp() });
  return { id: ref.id };
}
