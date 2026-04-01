// src/firebase/config.ts

import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// ESTE OBJETO ES PRIVADO. No lo subas a GitHub en producción.
// Usaremos variables de entorno más adelante.
// Import the functions you need from the SDKs you need
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDrFpeQP_2zheqWeUX8xrexDCcdw4Ra5lg",
  authDomain: "rb-cosmetica.firebaseapp.com",
  projectId: "rb-cosmetica",
  storageBucket: "rb-cosmetica.firebasestorage.app",
  messagingSenderId: "381347862758",
  appId: "1:381347862758:web:2c1f20cefb16e2a0d78327"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);

// Inicializar y exportar servicios
export const db = getFirestore(app);
export const auth = getAuth(app);