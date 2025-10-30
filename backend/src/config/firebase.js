const admin = require("firebase-admin");
const path = require("path");

// Load the service account key file
const serviceAccount = require(path.join(__dirname, "serviceAccountKey.json"));

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  storageBucket: "sjbay-344f0.firebasestorage.app"
});

const db = admin.firestore();
const bucket = admin.storage().bucket();

console.log("Firebase Storage bucket:", bucket.name); // For debugging

module.exports = { admin, db, storage: bucket };
