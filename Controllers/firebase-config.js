import { initializeApp } from 'https://www.gstatic.com/firebasejs/12.11.0/firebase-app.js'
import { getAuth } from 'https://www.gstatic.com/firebasejs/12.11.0/firebase-auth.js'

const firebaseConfig = {
  apiKey: "AIzaSyCumn8xk4aBgxdNvtxPyIP7g74INrp7Mwo",
  authDomain: "emprende-u-83a21.firebaseapp.com",
  projectId: "emprende-u-83a21",
  storageBucket: "emprende-u-83a21.firebasestorage.app",
  messagingSenderId: "362755730701",
  appId: "1:362755730701:web:1a3a88199c65ea94369444"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export {app, auth};

console.log("proyecto inicializado");
console.log("proyecto: ", app.options.projectId);
console.log("App name: ", app.name);