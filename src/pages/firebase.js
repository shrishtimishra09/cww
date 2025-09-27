import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyA_dyylWjpBPsZhdUw-DNhUZtvZCLlYhog",
  authDomain: "chat-with-warrior.firebaseapp.com",
  projectId: "chat-with-warrior",
  storageBucket: "chat-with-warrior.appspot.com",
  messagingSenderId: "15316824412",
  appId: "1:15316824412:web:14db2daf50589168279199",
  measurementId: "G-H43RCBCDVN"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const db = getFirestore(app);
