import { useState } from "react";
import { Alert } from "react-native";
import { auth, db } from "../services/firebaseConfig";
import { updateProfile, sendPasswordResetEmail, signOut } from "firebase/auth";
import { doc, updateDoc, getDoc } from "firebase/firestore";
import { useNavigation } from "@react-navigation/native";
import { useFocusEffect } from "@react-navigation/native";
import { useCallback } from "react";

export const useDoctorProfileViewModel = () => {
  const navigation = useNavigation();
  const user = auth.currentUser;

  // Estados del perfil
  const [profileData, setProfileData] = useState({
    name: user?.displayName || "",
    email: user?.email || "",
    specialty: "General", // Valor por defecto
  });
  
  // Estado para el Modal de Edición
  const [modalVisible, setModalVisible] = useState(false);
  const [newName, setNewName] = useState(user?.displayName || "");
  const [newSpecialty, setNewSpecialty] = useState(profileData.specialty);
  const [loading, setLoading] = useState(false);

  // Cargar datos extra (Especialidad) desde Firestore
  useFocusEffect(
    useCallback(() => {
      if (user) {
        fetchProfileData();
        setNewName(user.displayName || ""); // Asegura que el modal inicie con el nombre actual
      }
    }, [user])
  );
  
  const fetchProfileData = async () => {
    if (!user) return;
    try {
      const userDoc = await getDoc(doc(db, "users", user.uid));
      if (userDoc.exists()) {
        const data = userDoc.data();
        setProfileData(prev => ({
          ...prev,
          specialty: data.specialty || "General",
          name: user.displayName || data.name,
        }));
        setNewSpecialty(data.specialty || "General");
      }
    } catch (error) {
      console.error("Error cargando datos del doctor:", error);
    }
  };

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

  // 2. ACTUALIZAR DATOS PROFESIONALES (Nombre y Especialidad)
  const handleUpdateProfile = async () => {
    if (!newName.trim() || !newSpecialty.trim()) {
      Alert.alert("Error", "Los campos no pueden estar vacíos.");
      return;
    }

    setLoading(true);
    try {
      // A) Actualizar en Auth (para el nombre de usuario de Firebase)
      if (newName !== profileData.name) {
          await updateProfile(user, { displayName: newName });
      }
      
      // B) Actualizar en Firestore (Nombre y Especialidad)
      const userRef = doc(db, "users", user.uid);
      await updateDoc(userRef, { 
          name: newName, 
          specialty: newSpecialty 
      });

      // Actualizar estados locales y cerrar modal
      setProfileData({ ...profileData, name: newName, specialty: newSpecialty });
      setModalVisible(false);
      Alert.alert("¡Éxito!", "Tu perfil profesional ha sido actualizado.");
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
      `Se enviará un correo de restablecimiento a ${user.email}. ¿Deseas continuar?`,
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Enviar Correo",
          onPress: async () => {
            try {
              await sendPasswordResetEmail(auth, user.email);
              Alert.alert("Correo Enviado", "Revisa tu bandeja de entrada para crear una nueva contraseña.");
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
    profileData,
    modalVisible,
    setModalVisible,
    newName,
    setNewName,
    newSpecialty,
    setNewSpecialty,
    loading,
    handleLogout,
    handleUpdateProfile,
    handleChangePassword,
    fetchProfileData
  };
};