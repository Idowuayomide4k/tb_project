// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAdhpi10iJxdgPH9rSAwO1RRb0FaZ9ClFw",
  authDomain: "tuberculosis-4ee43.firebaseapp.com",
  projectId: "tuberculosis-4ee43",
  storageBucket: "tuberculosis-4ee43.firebasestorage.app",
  messagingSenderId: "1066010390771",
  appId: "1:1066010390771:web:b6a0c712f24d6455018786",
  measurementId: "G-QB2JB4CNV4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);