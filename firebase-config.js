import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
apiKey: "AIzaSyBxsB_4p3m_k2h8pYg18ZjeP6HClP0ONHU",
  authDomain: "NIN.mod.Pha",
  databaseURL: "pannel-e184d.firebasestorage.app",
  projectId: "pannel-e184d",
  storageBucket: "pannel-e184d.firebasestorage.app",
  messagingSenderId: "247063118725",
  appId: "1:247063118725:android:b9a4313609a5f67aaf7aec",
  measurementId: "G-L9ZMF6BCJ4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };