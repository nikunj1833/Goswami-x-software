import { initializeApp, getApps, getApp, type FirebaseApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, type Auth } from "firebase/auth";
import { getFirestore, type Firestore } from "firebase/firestore";
import { getFirebaseClientConfig, type FirebaseClientConfig } from "@/lib/env";

let firebaseApp: FirebaseApp | null = null;
let auth: Auth | null = null;
let db: Firestore | null = null;
let googleProvider: GoogleAuthProvider | null = null;
let pendingInitPromise: Promise<Auth | null> | null = null;

export function initFirebase(overrideConfig?: FirebaseClientConfig | null) {
  if (auth && db && googleProvider) {
    return { firebaseApp, auth, db, googleProvider };
  }

  const clientConfig = overrideConfig || getFirebaseClientConfig();

  if (clientConfig) {
    try {
      if (!getApps().length) {
        firebaseApp = initializeApp(clientConfig);
      } else {
        firebaseApp = getApp();
      }
      auth = getAuth(firebaseApp);
      db = getFirestore(firebaseApp);
      if (!googleProvider) {
        googleProvider = new GoogleAuthProvider();
        googleProvider.setCustomParameters({
          prompt: "select_account",
        });
      }
    } catch (err) {
      console.warn("[Firebase Client] Error initializing Firebase:", err);
    }
  } else if (typeof window !== "undefined" && !overrideConfig) {
    // Build-time NEXT_PUBLIC_FIREBASE_* values were absent; caller may still resolve via /api/auth/config
  }

  return { firebaseApp, auth, db, googleProvider };
}

// Initial eager initialization from build-time config when present
initFirebase();

export function getClientAuth(): Auth | null {
  if (!auth) {
    initFirebase();
  }
  return auth;
}

/**
 * Ensures Firebase Client Auth is initialized, falling back to /api/auth/config
 * if build-time NEXT_PUBLIC_FIREBASE_* env vars were not inlined.
 */
export async function ensureClientAuth(): Promise<Auth | null> {
  if (auth) return auth;

  initFirebase();
  if (auth) return auth;

  if (typeof window === "undefined") {
    return null;
  }

  if (!pendingInitPromise) {
    pendingInitPromise = (async () => {
      try {
        const res = await fetch("/api/auth/config", { cache: "no-store" });
        if (!res.ok) return null;
        const data = (await res.json()) as {
          configured?: boolean;
          config?: FirebaseClientConfig;
        };
        if (data?.configured && data.config?.apiKey && data.config?.projectId) {
          initFirebase(data.config);
        }
        return auth;
      } catch (err) {
        console.warn("[Firebase Client] Runtime config fallback failed:", err);
        return null;
      } finally {
        pendingInitPromise = null;
      }
    })();
  }

  return pendingInitPromise;
}

export function getClientDb(): Firestore | null {
  if (!db) {
    initFirebase();
  }
  return db;
}

export function getGoogleProvider(): GoogleAuthProvider {
  if (!googleProvider) {
    initFirebase();
  }
  if (!googleProvider) {
    googleProvider = new GoogleAuthProvider();
    googleProvider.setCustomParameters({
      prompt: "select_account",
    });
  }
  return googleProvider;
}

export { firebaseApp, auth, db, googleProvider };
