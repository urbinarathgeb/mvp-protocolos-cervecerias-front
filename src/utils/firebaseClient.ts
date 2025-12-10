// src/firebaseClient.ts

import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: 'AIzaSyBDpq1g9k2RbdjefaAWMKrhDfU__-lBzG4',
  authDomain: 'protocolo-cervecero-auth.firebaseapp.com',
  projectId: 'protocolo-cervecero-auth',
  storageBucket: 'protocolo-cervecero-auth.firebasestorage.app',
  messagingSenderId: '46506421716',
  appId: '1:46506421716:web:03565cc78296e787affa41',
};

// Inicializa Firebase
const app = initializeApp(firebaseConfig);

// Inicializa y exporta el servicio de autenticación
export const auth = getAuth(app);
