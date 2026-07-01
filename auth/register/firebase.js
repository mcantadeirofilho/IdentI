// Exemplo de configuração Firebase
import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "SUA_API_KEY",
  authDomain: "identi-app.firebaseapp.com",
  projectId: "identi-app",
  storageBucket: "identi-app.appspot.com",
  messagingSenderId: "SENDER_ID",
  appId: "APP_ID",
};

export const app = initializeApp(firebaseConfig);