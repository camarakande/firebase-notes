import { getFirestore, collection, getDocs } from "firebase/firestore";
const db = getFirestore();
const snap = await getDocs(collection(db, "users"));
