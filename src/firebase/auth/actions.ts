'use server';

import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
  signOut,
} from 'firebase/auth';
import { initializeFirebase } from '@/firebase';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { getFirestore } from 'firebase/firestore';

initializeFirebase();
const auth = getAuth();
const db = getFirestore();

export async function handleSignUp(data: { email: any; password: any; displayName: any; }) {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, data.email, data.password);
    const user = userCredential.user;

    await updateProfile(user, {
      displayName: data.displayName,
    });

    await setDoc(doc(db, 'users', user.uid), {
      displayName: data.displayName,
      email: user.email,
      photoURL: user.photoURL,
      createdAt: serverTimestamp(),
    });

    return { user };
  } catch (error: any) {
    return { error };
  }
}

export async function handleSignIn(data: { email: any; password: any; }) {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, data.email, data.password);
    return { user: userCredential.user };
  } catch (error: any) {
    return { error };
  }
}

export async function handleSignOut() {
  try {
    await signOut(auth);
    return { success: true };
  } catch (error: any) {
    return { error };
  }
}
