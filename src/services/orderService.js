import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db, firebaseReady } from '../firebase/config';

export async function createOrder(order) {
  if (!firebaseReady) {
    localStorage.setItem('jk-bros-last-order', JSON.stringify(order));
    return { id: `LOCAL-${Date.now()}` };
  }
  const ref = await addDoc(collection(db, 'orders'), { ...order, createdAt: serverTimestamp() });
  return { id: ref.id };
}
