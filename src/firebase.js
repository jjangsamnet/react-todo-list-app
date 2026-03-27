import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBgoRcV7s9TltNSS3lyY_WfeaUoQ_-p6NM",
  authDomain: "react-todo-list-db-fc00d.firebaseapp.com",
  projectId: "react-todo-list-db-fc00d",
  storageBucket: "react-todo-list-db-fc00d.firebasestorage.app",
  messagingSenderId: "351271293426",
  appId: "1:351271293426:web:b46b2a3fba245dc2a19b6b"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
