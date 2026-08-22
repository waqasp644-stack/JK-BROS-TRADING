import { initializeApp } from "firebase/app";
import { 
  getAuth, 
  GoogleAuthProvider, 
  setPersistence, 
  browserLocalPersistence 
} from "firebase/auth";
import { 
  getFirestore, 
  doc, 
  getDoc, 
  setDoc, 
  updateDoc, 
  collection, 
  getDocs 
} from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAVtVsAdopMHpD6xT2VuR74RAWjDOsLcZU",
  authDomain: "jk-bros-trading.firebaseapp.com",
  projectId: "jk-bros-trading",
  storageBucket: "jk-bros-trading.firebasestorage.app",
  messagingSenderId: "900312726458",
  appId: "1:900312726458:web:4900655d2e049c7a573b83",
  measurementId: "G-FFET3RQHMS"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

setPersistence(auth, browserLocalPersistence);

export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({
  prompt: 'select_account'
});

// Primary Owner Email Address
export const PRIMARY_OWNER_EMAIL = "jkbrostrading@gmail.com"; 

// Database functions
export const getUserRole = async (userId, userEmail) => {
  if (userEmail === PRIMARY_OWNER_EMAIL) return 'owner';
  try {
    const userDoc = await getDoc(doc(db, 'users', userId));
    if (userDoc.exists()) {
      return userDoc.data().role || 'user';
    }
    return 'user';
  } catch (error) {
    console.error("Error fetching user role:", error);
    return 'user';
  }
};

export const syncUserToFirestore = async (user) => {
  if (!user) return;
  const userRef = doc(db, 'users', user.uid);
  const userSnap = await getDoc(userRef);

  if (!userSnap.exists()) {
    await setDoc(userRef, {
      uid: user.uid,
      email: user.email,
      name: user.displayName || 'User',
      role: user.email === PRIMARY_OWNER_EMAIL ? 'owner' : 'user',
      createdAt: new Date()
    });
  }
};

export const getAllUsers = async () => {
  try {
    const querySnapshot = await getDocs(collection(db, 'users'));
    const users = [];
    querySnapshot.forEach((docSnap) => {
      users.push({ id: docSnap.id, ...docSnap.data() });
    });
    return users;
  } catch (error) {
    console.error("Error fetching users:", error);
    return [];
  }
};

export const updateUserRole = async (userId, newRole) => {
  try {
    const userRef = doc(db, 'users', userId);
    await updateDoc(userRef, {
      role: newRole,
      updatedAt: new Date()
    });
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export default app;