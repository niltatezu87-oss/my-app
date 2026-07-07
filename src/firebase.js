// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// FirebaseコンソールからコピーしたあなたのConfigをここに貼り付けます
const firebaseConfig = {
  apiKey: "AIzaSyAH1ej9mVUqxsBYjYgsUtbiBuX11KdwsyA",
  authDomain: "log-in-e9cb1.firebaseapp.com",
  projectId: "log-in-e9cb1",
  storageBucket: "log-in-e9cb1.firebasestorage.app",
  messagingSenderId: "424633976049",
  appId: "1:424633976049:web:65694b4dd6b02e4e77d550",
  measurementId: "G-W0G29MB12E"
};

// Firebaseの初期化
const app = initializeApp(firebaseConfig);

// 認証（Authentication）機能のインスタンスをエクスポート
export const auth = getAuth(app);
