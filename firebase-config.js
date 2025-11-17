// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyCARStsLJkIZ8zG4Ezz2warCEaOrgOCJzs",
  authDomain: "admin-panel-4.firebaseapp.com",
  databaseURL: "https://admin-panel-4-default-rtdb.firebaseio.com",
  projectId: "admin-panel-4",
  storageBucket: "admin-panel-4.firebasestorage.app",
  messagingSenderId: "519462624754",
  appId: "1:519462624754:web:7e09920bd0cc9e560adf6b",
  measurementId: "G-DE2QJ9XDHH"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };