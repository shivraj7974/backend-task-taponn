// const admin = require("firebase-admin");
// const path = require("path");

// const serviceAccount = require(path.join(
//   __dirname,
//   "../../serviceAccountKey.json"
// ));

// admin.initializeApp({
//   credential: admin.credential.cert(serviceAccount),
// });

// const auth = admin.auth();
// const db = admin.firestore();

// module.exports = { auth, db };


const admin = require("firebase-admin");
const path = require("path");

// ALWAYS resolve from project root
const serviceAccountPath = path.resolve(
  __dirname,
  "../../serviceAccountKey.json"
);

const serviceAccount = require(serviceAccountPath);

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

const auth = admin.auth();
const db = admin.firestore();

module.exports = { auth, db };
