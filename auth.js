import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
const auth = getAuth();
await signInWithEmailAndPassword(auth, email, password);
