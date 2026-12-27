import { getStorage, ref, uploadBytes } from "firebase/storage";
const storage = getStorage();
await uploadBytes(ref(storage, "avatars/u1.png"), file);
