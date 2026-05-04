// CONFIG FIREBASE
const firebaseConfig = {
  apiKey: "AIzaSyByO9Evs3lw8LchzMOF3eh0GUlJdTDRFWQ",
  authDomain: "crud05-05.firebaseapp.com",
  projectId: "crud05-05",
  storageBucket: "crud05-05.firebasestorage.app",
  messagingSenderId: "222334198017",
  appId: "1:222334198017:web:0db68df70903496219fb00",
  measurementId: "G-1THZJ9PRJK"
};

// INICIALIZA
firebase.initializeApp(firebaseConfig);

// SERVIÇOS GLOBAIS
const db = firebase.firestore();
const storage = firebase.storage();