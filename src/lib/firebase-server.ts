import 'server-only'
import { initializeApp, getApp, getApps, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { getAuth } from 'firebase-admin/auth';

let firestore: ReturnType<typeof getFirestore> | undefined;
let auth: ReturnType<typeof getAuth> | undefined;

try {
    const serviceAccountString = process.env.FIREBASE_SERVICE_ACCOUNT_KEY;
    if (serviceAccountString && serviceAccountString !== 'undefined' && serviceAccountString.trim() !== '') {
        const serviceAccount = JSON.parse(serviceAccountString);

        const app = !getApps().length
          ? initializeApp({
              credential: cert(serviceAccount),
            })
          : getApp();

        firestore = getFirestore(app);
        auth = getAuth(app);
    } else {
        console.warn("FIREBASE_SERVICE_ACCOUNT_KEY is not set or is invalid. Firebase admin features will be disabled.");
    }
} catch (e) {
    console.error("Failed to parse FIREBASE_SERVICE_ACCOUNT_KEY or initialize firebase-admin", e);
    firestore = undefined;
    auth = undefined;
}


export { firestore, auth };
