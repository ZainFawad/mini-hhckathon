// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { 
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBX8RnAAe_HMq1hQds6PgZfzGLR43PHq8Y",
  authDomain: "pitchcraft-app-d0e10.firebaseapp.com",
  projectId: "pitchcraft-app-d0e10",
  storageBucket: "pitchcraft-app-d0e10.firebasestorage.app",
  messagingSenderId: "703568035989",
  appId: "1:703568035989:web:d59c6b5d008790d8bb5b9c",
  measurementId: "G-66YX55N6B3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const analytics = getAnalytics(app);

// Export auth methods
export {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged
}

export default app