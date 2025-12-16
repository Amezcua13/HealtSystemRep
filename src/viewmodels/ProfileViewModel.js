import { useState } from "react";
import { Alert } from "react-native";
import { auth, db } from "../services/firebaseConfig";
import { updateProfile, sendPasswordResetEmail, signOut } from "firebase/auth";
import { doc, updateDoc } from "firebase/firestore";
import { useNavigation } from "@react-navigation/native";

export const useProfileViewModel = () => {
  const navigation = useNavigation();
  const user = auth.currentUser;

  // Estado para el Modal de Edición
  const [modalVisible, setModalVisible] = useState(false);
  const [newName, setNewName] = useState(user?.displayName || "");
  const [loading, setLoading] = useState(false);

  // 1. CERRAR SESIÓN
  const handleLogout = () => {
    Alert.alert("Cerrar Sesión", "¿Estás seguro?", [
      { text: "Cancelar", style: "cancel" },
      { 
        text: "Salir", 
        style: "destructive",
        onPress: () => {
          signOut(auth)
            .then(() => navigation.reset({ index: 0, routes: [{ name: "Login" }] }))
            .catch((error) => console.error("Error al salir:", error));
        }
      }
    ]);
  };

  // 2. ACTUALIZAR NOMBRE
  const handleUpdateName = async () => {
    if (!newName.trim()) {
      Alert.alert("Error", "El nombre no puede estar vacío.");
      return;
    }

    setLoading(true);
    try {
      // A) Actualizar en Auth (Login)
      await updateProfile(user, { displayName: newName });
      
      // B) Actualizar en Firestore (Base de datos)
      const userRef = doc(db, "users", user.uid);
      await updateDoc(userRef, { name: newName });

      Alert.alert("¡Éxito!", "Tu nombre ha sido actualizado.");
      setModalVisible(false); // Cierra el modal
    } catch (error) {
      console.error("Error actualizando perfil:", error);
      Alert.alert("Error", "No se pudo actualizar el perfil.");
    } finally {
      setLoading(false);
    }
  };

  // 3. CAMBIAR CONTRASEÑA (Método Seguro por Email)
  const handleChangePassword = () => {
    Alert.alert(
      "Cambiar Contraseña",
      `Te enviaremos un enlace a ${user.email} para restablecer tu contraseña. ¿Deseas continuar?`,
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Enviar Correo",
          onPress: async () => {
            try {
              await sendPasswordResetEmail(auth, user.email);
              Alert.alert("Correo Enviado", "Revisa tu bandeja de entrada (y spam) para crear una nueva contraseña.");
            } catch (error) {
              console.error("Error password reset:", error);
              Alert.alert("Error", "No se pudo enviar el correo.");
            }
          }
        }
      ]
    );
  };

  return {
    user,
    modalVisible,
    setModalVisible,
    newName,
    setNewName,
    loading,
    handleLogout,
    handleUpdateName,
    handleChangePassword
  };
};