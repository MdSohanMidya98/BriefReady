
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyC8njPEjoM1B4ZYMTjA_AJQnIPvtm5_bfg",
  authDomain: "briefready-78474.firebaseapp.com",
  projectId: "briefready-78474",
  storageBucket: "briefready-78474.firebasestorage.app",
  messagingSenderId: "95257554975",
  appId: "1:95257554975:web:20b83208b3bab3f052e52a"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;
