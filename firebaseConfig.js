// firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithCredential } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Senin Firebase ayarların
const firebaseConfig = {
  apiKey: "AIzaSyD_grrovE8nwhxkCzgO3CSjmJ4S6npQ-3k",
  authDomain: "coffeapp-bec08.firebaseapp.com",
  projectId: "coffeapp-bec08",
  storageBucket: "coffeapp-bec08.appspot.com",
  messagingSenderId: "24426073095",
  appId: "1:24426073095:web:8a212c9c8743fd08bfeea2",
};

// Initialize
const app = initializeApp(firebaseConfig);

// Exportlar
export const auth = getAuth(app);
export const db = getFirestore(app);
export { GoogleAuthProvider, signInWithCredential };
