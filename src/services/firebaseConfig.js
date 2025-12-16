import { initializeApp, getApps, getApp } from "firebase/app";
import {
  getAuth,
  initializeAuth,
  getReactNativePersistence,
} from "firebase/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getFirestore, initializeFirestore } from "firebase/firestore"; // <-- Importación modificada

// Configuración de Firebase
const firebaseConfig = {
  apiKey: "AIzaSyB4d7yFxkNcgD8jCmt18mk9RVaqKUwXYU0",
  authDomain: "citas-65ed7.firebaseapp.com",
  projectId: "citas-65ed7",
  storageBucket: "citas-65ed7.appspot.com",
  messagingSenderId: "275429010330",
  appId: "1:275429010330:web:65abfeecac4eaed8d46823",
  measurementId: "G-LW85ZG0XPD",
};

// 📌 Evita inicializar Firebase más de una vez
const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

// 📌 1. Inicializa la Autenticación con persistencia local (ya estaba correcto)
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

// 📌 2. Inicializa Firestore y habilita la caché offline para lectura (¡NUEVO!)
const db = initializeFirestore(app, {
    // Esto asegura que la base de datos local esté activa
    experimentalForceLongPolling: true, // Útil para entornos de desarrollo como Expo Web
    cacheSizeBytes: 10485760, // Tamaño de la caché (10MB)
});

// Nota: La persistencia de Firestore se habilita automáticamente al usar initializeFirestore.
// Si deseas un manejo de errores más explícito, usarías enablePersistence, pero esta forma es más limpia.

export { auth, db };