import "server-only";

import {
  cert,
  getApps,
  initializeApp,
  getApp,
} from "firebase-admin/app";

import { getFirestore } from "firebase-admin/firestore";

const initializeFirebaseAdmin = () => {
  // Prevent duplicate initialization
  if (getApps().length > 0) {
    return getApp();
  }

  const projectId = process.env.FIREBASE_PROJECT_ID;

  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;

  const privateKey =
    process.env.FIREBASE_PRIVATE_KEY?.replace(
      /\\n/g,
      "\n"
    );

  // Validate environment variables
  if (!projectId || !clientEmail || !privateKey) {
    throw new Error(
      "Missing Firebase Admin environment variables."
    );
  }

  return initializeApp({
    credential: cert({
      projectId,
      clientEmail,
      privateKey,
    }),
  });
};

// Export Firestore database instance
export const getAdminDb = () => {
  const app = initializeFirebaseAdmin();

  return getFirestore(app);
};