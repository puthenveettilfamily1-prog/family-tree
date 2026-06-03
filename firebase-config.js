import { initializeApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js";

const firebaseConfig = {
apiKey: "AIzaSyDUJeRTB3sbGaYQr1WP7XkJouiY9HHjmtk",
authDomain: "puthenveettil-family-tre-a1707.firebaseapp.com",
projectId: "puthenveettil-family-tre-a1707",
storageBucket: "puthenveettil-family-tre-a1707.firebasestorage.app",
messagingSenderId: "500449140763",
appId: "1:500449140763:web:4a9c26c3e9aa573d0d98be"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
