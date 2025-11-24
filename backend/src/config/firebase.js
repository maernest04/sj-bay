const admin = require("firebase-admin");
const path = require("path");

// For development - load from .env file
if (process.env.NODE_ENV !== 'production') {
  require('dotenv').config();
}

let serviceAccount;
  // Load from environment variables
  serviceAccount = {
    type: process.env.REACT_APP_FIREBASE_TYPE,
    project_id: process.env.REACT_APP_FIREBASE_PROJECT_ID,
    private_key_id: process.env.REACT_APP_FIREBASE_PRIVATE_KEY_ID,
    private_key: process.env.REACT_APP_FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
    client_email: process.env.REACT_APP_FIREBASE_CLIENT_EMAIL,
    client_id: process.env.REACT_APP_FIREBASE_CLIENT_ID,
    auth_uri: process.env.REACT_APP_FIREBASE_AUTH_URI,
    token_uri: process.env.REACT_APP_FIREBASE_TOKEN_URI,
    auth_provider_x509_cert_url: process.env.REACT_APP_FIREBASE_AUTH_PROVIDER_CERT_URL,
    client_x509_cert_url: process.env.REACT_APP_FIREBASE_CLIENT_CERT_URL,
    universe_domain: process.env.REACT_APP_FIREBASE_UNIVERSE_DOMAIN
  };

// Validate required service account fields
if (!serviceAccount.private_key || !serviceAccount.client_email) {
  throw new Error('Missing required Firebase service account configuration');
}

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  storageBucket: "sjbay-344f0.firebasestorage.app"
});

const db = admin.firestore();
const bucket = admin.storage().bucket();

console.log("Firebase Storage bucket:", bucket.name); // For debugging

module.exports = { admin, db, storage: bucket };
