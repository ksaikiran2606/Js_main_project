
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
  import {getAuth} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js"
  import {getFirestore} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js"

  const firebaseConfig = {
    apiKey: "AIzaSyBegCvBFibaoTataS8P2hdRxD4W6J4NEfE",
    authDomain: "mu-project-c0df8.firebaseapp.com",
    projectId: "mu-project-c0df8",
    storageBucket: "mu-project-c0df8.firebasestorage.app",
    messagingSenderId: "506920021857",
    appId: "1:506920021857:web:8f484828fa7de389ad1f20",
    measurementId: "G-WRLCPN1Z91"
  };


  export const firebaseproject = initializeApp(firebaseConfig);
  export const authentication = getAuth(firebaseproject);
  export const db=getFirestore(firebaseproject)
