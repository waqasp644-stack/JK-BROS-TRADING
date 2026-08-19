import { collection, getDocs, orderBy, query } from 'firebase/firestore';
import { db, firebaseReady } from '../firebase/config';
import { products as fallbackProducts } from '../data/products';

export async function getProducts() {
  if (!firebaseReady) return fallbackProducts;
  const snapshot = await getDocs(query(collection(db, 'products'), orderBy('createdAt', 'desc')));
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
}
