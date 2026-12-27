
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyD1xZ4T44u3u7uexBSep0KeJGZfQP_hOEQ",
  authDomain: "nios-saathi.firebaseapp.com",
  projectId: "nios-saathi",
  storageBucket: "nios-saathi.firebasestorage.app",
  messagingSenderId: "346638314354",
  appId: "1:346638314354:web:1fd85ae2f8be88930b8beb",
  measurementId: "G-R2MXG2R24P"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
