import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
const firebaseConfig = {
  apiKey: "AIzaSyDl7l_N-maWGTZo3D2SvRSaTJl9A96GTfM",
  authDomain: "battle-compare.firebaseapp.com",
  projectId: "battle-compare",
  storageBucket: "battle-compare.firebasestorage.app",
  messagingSenderId: "1014188657970",
  appId: "1:1014188657970:web:4251b816c4ececb80a9b2b",
  measurementId: "G-TTP19EZ5B8",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const analytics = getAnalytics(app);
export const auth = getAuth(app);
