/* eslint-disable no-unused-vars */
// @ts-nocheck
import dotenv from 'dotenv';
dotenv.config();
import { initializeApp, cert, getApps } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import { building } from "$app/environment";
// Credentials are read from runtime environment variables (set them on the Cloud Run service).
// import serviceAccount from "../../../serviceAccountKey.json";

// @ts-ignore
// const service = serviceAccount;

const serviceCheck = {
  type: process.env.FIREBASE_TYPE,
  project_id: process.env.PROJECT_ID,
  private_key_id: process.env.PRIVATE_KEY_ID,
  private_key: process.env.PRIVATE_KEY?.replace(/\\n/gm, "\n"),
  client_email: process.env.CLIENT_EMAIL,
  client_id: process.env.CLIENT_ID,
  auth_uri: process.env.AUTH_URI,
  token_uri: process.env.TOKEN_URI,
  auth_provider_x509_cert_url: process.env.AUTH_PROVIDER_CERT_URL,
  client_x509_cert_url: process.env.CLIENT_CERT_URL,
  universe_domain: process.env.UNIVERSAL_DOMAIN
}

let firebaseApp;
let firestore;

// console.log("Apps: ", getApps())

// Skip initialization during `vite build`: SvelteKit imports server modules to analyse
// routes, and the credentials only exist at runtime (Cloud Run env vars / secrets).
if (!building) {
  if (!getApps().length) {
    firebaseApp = initializeApp({
      credential: cert(serviceCheck)
    }, "company-app-5");
  } else {
    firebaseApp = getApps()[0];
  }

  firestore = getFirestore(firebaseApp, "company-website");
}

export {firestore}