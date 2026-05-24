"use client";

import { FirebaseApp, getApps, initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { doc, getFirestore, setDoc } from "firebase/firestore";

let app: FirebaseApp | null = null;

export function getFirebaseApp() {
  if (app) return app;

  const config = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  };

  if (!config.apiKey || !config.projectId) {
    throw new Error("Firebase no esta configurado. Revisa las variables NEXT_PUBLIC_FIREBASE_*.");
  }

  app = getApps()[0] ?? initializeApp(config);
  return app;
}

export async function signInWithGoogle() {
  const auth = getAuth(getFirebaseApp());
  const provider = new GoogleAuthProvider();
  return signInWithPopup(auth, provider);
}

export async function saveProgressToFirestore(
  userId: string,
  progress: { xp: number; streak: number; completedLessons: string[]; completedExercises: string[] },
) {
  const db = getFirestore(getFirebaseApp());
  await setDoc(doc(db, "javaAcademyProgress", userId), progress, { merge: true });
}

