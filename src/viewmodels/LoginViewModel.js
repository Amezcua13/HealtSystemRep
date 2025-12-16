// UBICACIÓN: src/viewmodels/LoginViewModel.js
import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "../services/firebaseConfig";
import { useNavigation } from "@react-navigation/native";

export const useLoginViewModel = () => {
  const navigation = useNavigation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // Configuración de la Alerta Personalizada
  const [alertConfig, setAlertConfig] = useState({
    visible: false,
    title: "",
    message: "",
    type: "error" // puede ser 'error' o 'success'
  });

  const hideAlert = () => {
    setAlertConfig({ ...alertConfig, visible: false });
  };

  const showAlert = (title, message, type = "error") => {
    setAlertConfig({ visible: true, title, message, type });
  };

  const handleLogin = async () => {
    if (!email || !password) {
      showAlert("⚠️ Campos Vacíos", "Por favor ingresa tu correo y contraseña.");
      return;
    }

    setLoading(true);
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      const userDoc = await getDoc(doc(db, "users", user.uid));

      if (userDoc.exists()) {
        const userData = userDoc.data();
        if (userData.role === "doctor") {
          navigation.reset({ index: 0, routes: [{ name: "DoctorNavigator" }] });
        } else {
          navigation.reset({ index: 0, routes: [{ name: "Home" }] });
        }
      } else {
        showAlert("Error de Cuenta", "No se encontraron datos de usuario en el sistema.");
      }

    } catch (error) {
      console.log("Login Error:", error.code);
      
      switch (error.code) {
        case "auth/wrong-password":
        case "auth/invalid-credential":
          showAlert("🚫 Acceso Denegado", "El correo o la contraseña son incorrectos. Inténtalo de nuevo.");
          break;
        case "auth/user-not-found":
          showAlert("👤 No Encontrado", "No existe ninguna cuenta registrada con este correo.");
          break;
        case "auth/invalid-email":
          showAlert("📧 Correo Inválido", "El formato del correo electrónico no es correcto.");
          break;
        case "auth/too-many-requests":
          showAlert("⏳ Cuenta Bloqueada", "Has intentado demasiadas veces. Espera unos minutos.");
          break;
        default:
          showAlert("Error Inesperado", error.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return {
    email,
    password,
    loading,
    setEmail,
    setPassword,
    handleLogin,
    alertConfig, 
    hideAlert  
  };
};