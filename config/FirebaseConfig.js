// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: "chadai-37e3b.firebaseapp.com",
  projectId: "chadai-37e3b",
  storageBucket: "chadai-37e3b.firebasestorage.app",
  messagingSenderId: "844912921673",
  appId: "1:844912921673:web:eff437d5a46fb48d384398",
  measurementId: "G-JETSH6KZKR"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const db = getFirestore(app);