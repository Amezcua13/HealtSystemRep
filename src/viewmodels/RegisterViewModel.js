import { useState } from "react";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { auth, db } from "../services/firebaseConfig";
import { useNavigation } from "@react-navigation/native";

export const useRegisterViewModel = () => {
  const navigation = useNavigation();
  
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("patient"); // <--- NUEVO ESTADO (Default: paciente)
  const [loading, setLoading] = useState(false);

  // Alertas
  const [alertConfig, setAlertConfig] = useState({ visible: false, title: "", message: "", type: "error" });
  const hideAlert = () => setAlertConfig({ ...alertConfig, visible: false });
  const showAlert = (title, message, type = "error") => setAlertConfig({ visible: true, title, message, type });

  const handleRegister = async () => {
    if (!name || !email || !password) {
      showAlert("⚠️ Faltan Datos", "Por favor completa todos los campos.");
      return;
    }
    if (password.length < 6) {
      showAlert("🔒 Contraseña Débil", "La contraseña debe tener al menos 6 caracteres.");
      return;
    }

    setLoading(true);
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      await updateProfile(user, { displayName: name });

      // GUARDAMOS EL ROL SELECCIONADO EN FIRESTORE
      await setDoc(doc(db, "users", user.uid), {
        uid: user.uid,
        name: name,
        email: email,
        role: role, // <--- AQUÍ SE GUARDA "doctor" O "patient"
        createdAt: new Date().toISOString(),
        // Si es doctor, agregamos un campo extra vacío para su especialidad
        specialty: role === "doctor" ? "General" : null 
      });

      showAlert("¡Cuenta Creada!", `Registrado exitosamente como ${role === 'doctor' ? 'Doctor' : 'Paciente'}.`, "success");
      
      setTimeout(() => {
        hideAlert();
        if (navigation) {
            // Si es doctor, lo ideal sería mandarlo a su dashboard o login
            navigation.reset({ index: 0, routes: [{ name: "Login" }] });
        }
      }, 1500);

    } catch (error) {
      console.log("Error Registro:", error.code);
      if (error.code === "auth/email-already-in-use") showAlert("Correo Duplicado", "Este correo ya está registrado.");
      else showAlert("Error", error.message);
    } finally {
      setLoading(false);
    }
  };

  return { 
    name, email, password, role, // Exportamos role
    loading, setName, setEmail, setPassword, setRole, // Exportamos setRole
    handleRegister, alertConfig, hideAlert 
  };
};