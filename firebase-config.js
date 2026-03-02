// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyDO_K9XYVtDdVZ-o24TfoxuNTxE_qf-IRU",
  authDomain: "app-store-d0f89.firebaseapp.com",
  databaseURL: "https://app-store-d0f89-default-rtdb.firebaseio.com",
  projectId: "app-store-d0f89",
  storageBucket: "app-store-d0f89.firebasestorage.app",
  messagingSenderId: "681590813851",
  appId: "1:681590813851:web:ae0ae59ab29d4b5052c23e",
  measurementId: "G-ZCZJQBR5F1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };