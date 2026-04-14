import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBTPD6IyvKk8_ztwelruLatbycEM_CxGGw",
  authDomain: "spotify-ad8ec.firebaseapp.com",
  databaseURL: "https://spotify-ad8ec-default-rtdb.firebaseio.com",
  projectId: "spotify-ad8ec",
  storageBucket: "spotify-ad8ec.firebasestorage.app",
  messagingSenderId: "995462925128",
  appId: "1:995462925128:web:56366f33793b381fe6c17d"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);