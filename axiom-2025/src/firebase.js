// Firebase configuration and initialization
import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyByhVgXTLVfQRyYnX24Y6KCD4GPoRlqrp0",
  authDomain: "axiom-2025-timer.firebaseapp.com",
  databaseURL: "https://axiom-2025-timer-default-rtdb.firebaseio.com",
  projectId: "axiom-2025-timer",
  storageBucket: "axiom-2025-timer.firebasestorage.app",
  messagingSenderId: "180360159799",
  appId: "1:180360159799:web:db17a35b16ed8ba06955b2"
};

// Initialize Firebase
let app;
let database;

try {
  app = initializeApp(firebaseConfig);
  database = getDatabase(app);
  console.log('Firebase initialized successfully');
} catch (error) {
  console.error('Firebase initialization error:', error);
  // Create a fallback database object to prevent app crashes
  database = null;
}

export { database };