// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBzvFGpwVVA5lw0i6sntUuMTL3QMx13IJA",
  authDomain: "broodl-8b86c.firebaseapp.com",
  projectId: "broodl-8b86c",
  storageBucket: "broodl-8b86c.firebasestorage.app",
  messagingSenderId: "384419926494",
  appId: "1:384419926494:web:6b83035e2fadc46e548d4f"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app)