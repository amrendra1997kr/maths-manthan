// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Replace this with your own Firebase config from Firebase Console
const firebaseConfig = {
    apiKey: "AIzaSyBHgBi8BP8JV9qx5tSe_8cZUb9ig5D7Uw4",
    authDomain: "maths-quiz-game-9b909.firebaseapp.com",
    projectId: "maths-quiz-game-9b909",
    storageBucket: "maths-quiz-game-9b909.firebasestorage.app",
    messagingSenderId: "670251374132",
    appId: "1:670251374132:web:411ab6195b3645f1205c61",
    measurementId: "G-RVFHFPNGLV"
};

const app = initializeApp(firebaseConfig);

// Export auth and db
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);