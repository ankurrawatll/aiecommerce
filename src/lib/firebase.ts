import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const env = import.meta.env;

// Firebase configuration for briefdharma project with environment variable override support
const firebaseConfig = {
  apiKey: env["VITE_FIREBASE_API_KEY"] || env["VITE_API_KEY"] || env["apiKey"] || "AIzaSyBz2vUck2xlOB1l05JU2jWWgektV0GlhrY",
  authDomain: env["VITE_FIREBASE_AUTH_DOMAIN"] || env["VITE_AUTH_DOMAIN"] || env["authDomain"] || "briefdharma.firebaseapp.com",
  projectId: env["VITE_FIREBASE_PROJECT_ID"] || env["VITE_PROJECT_ID"] || env["projectId"] || "briefdharma",
  storageBucket: env["VITE_FIREBASE_STORAGE_BUCKET"] || env["VITE_STORAGE_BUCKET"] || env["storageBucket"] || "briefdharma.firebasestorage.app",
  messagingSenderId: env["VITE_FIREBASE_MESSAGING_SENDER_ID"] || env["VITE_MESSAGING_SENDER_ID"] || env["messagingSenderId"] || "1057643456903",
  appId: env["VITE_FIREBASE_APP_ID"] || env["VITE_APP_ID"] || env["appId"] || "1:1057643456903:web:febb851c253a9c7c7b8b22",
};

// Initialize Firebase App singleton
const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

// Export Firestore Database instance
export const db = getFirestore(app);
