import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore"; // <--- Added this

const firebaseConfig = {
    apiKey: "AIzaSyDiBCKwfPLxH2MR_HH8TDXreWK8ZBPjGlo",
    authDomain: "ali-ai-database.firebaseapp.com",
    projectId: "ali-ai-database",
    storageBucket: "ali-ai-database.firebasestorage.app",
    messagingSenderId: "480550948790",
    appId: "1:480550948790:web:50a64bcb12b56f97a53b17",
    measurementId: "G-VK8Q4S1K2R"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app); // <--- Added this to export the database