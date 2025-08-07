import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore"

const firebaseConfig = {
  apiKey: "AIzaSyC2-6y4A0ZP_BETKJc_c2xXYT0u2VQ_gQg",
  authDomain: "notetest-6da95.firebaseapp.com",
  projectId: "notetest-6da95",
  storageBucket: "notetest-6da95.firebasestorage.app",
  messagingSenderId: "257376455091",
  appId: "1:257376455091:web:c8ca4eecf91748784323c6"
};
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export {db};