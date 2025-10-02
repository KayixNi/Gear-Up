// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyChgXpGyQyFTNXQc-m1FiU8lzRhtYnqzw0",
  authDomain: "gearup-5342d.firebaseapp.com",
  projectId: "gearup-5342d",
  storageBucket: "gearup-5342d.firebasestorage.app",
  messagingSenderId: "714779199937",
  appId: "1:714779199937:web:76f3d3fa3ad91b38b04740"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app)