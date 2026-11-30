import { initializeApp }
  from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";

import {
  getFirestore
}
from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";

const firebaseConfig = {

  apiKey: "AIzaSyA0s3cCUkrbq_21Fmqmh5_s1BxKiDYeoiI",
  authDomain: "wtems-quiz.firebaseapp.com",
  projectId: "wtems-quiz",
  messagingSenderId: "113197208349",
  appId: "1:113197208349:web:de56fa707a39940c6c07f4",
  measurementId: "G-F08CMEHKCB"

};

const app =
  initializeApp(firebaseConfig);

const db =
  getFirestore(app);

window.db = db;
