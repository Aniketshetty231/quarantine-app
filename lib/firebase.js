import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyA3QLjo_YQ0sK6NPQdPh0IpOZqJvKZd328",
  authDomain: "quarantine-app-4bdcc.firebaseapp.com",
  projectId: "quarantine-app-4bdcc",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
