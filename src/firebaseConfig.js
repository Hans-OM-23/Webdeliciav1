// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyDbISXsf8zrixNdadCmNRPnf6Po1Qd7G_k",
    authDomain: "fappwebdeliciav1.firebaseapp.com",
    projectId: "fappwebdeliciav1",
    storageBucket: "fappwebdeliciav1.firebasestorage.app",
    messagingSenderId: "1020914532287",
    appId: "1:1020914532287:web:5f6f0fb4be2c19ff4f6b0a",
    measurementId: "G-8VSMTN68VL"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);