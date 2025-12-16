import { useState } from "react";
import { Alert } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "../services/firebaseConfig"; 

export const useAppointmentDetailsViewModel = () => {
  const navigation = useNavigation();
  const route = useRoute();
  
  const { appointment } = route.params || {};

  const [diagnosis, setDiagnosis] = useState(appointment?.diagnosis || "");
  const [notes, setNotes] = useState(appointment?.notes || "");
  const [loading, setLoading] = useState(false);

  const isFinalized = appointment?.status === "finalizada" || appointment?.status === "cancelada";

  const handleFinishConsultation = async () => {
    if (!diagnosis.trim()) {
      Alert.alert("⚠️ Diagnóstico Vacío", "Debes escribir un diagnóstico antes de finalizar.");
      return;
    }

    setLoading(true);
    try {
      const appointmentRef = doc(db, "appointments", appointment.id);
      
      await updateDoc(appointmentRef, {
        diagnosis: diagnosis,
        notes: notes,
        status: "finalizada",
        finishedAt: new Date().toISOString()
      });

      Alert.alert("✅ Consulta Guardada", "La cita se ha cerrado y guardado correctamente.");
      navigation.goBack(); 

    } catch (error) {
      console.error("Error finalizando:", error);
      Alert.alert("Error", "No se pudo guardar la consulta.");
    } finally {
      setLoading(false);
    }
  };
  
  // FUNCIÓN CORREGIDA: CANCELAR CITA
  const handleCancelAppointment = async () => {
    Alert.alert("Cancelar Cita", "¿Estás seguro de que deseas cancelar esta cita?", [
      { text: "No", style: "cancel" },
      {
        text: "Sí, Cancelar",
        style: "destructive",
        onPress: async () => {
          setLoading(true);
          try {
            await updateDoc(doc(db, "appointments", appointment.id), {
              status: "cancelada"
            });
            Alert.alert("Cita Cancelada", "La cita ha sido marcada como cancelada.");
            navigation.goBack();
          } catch (error) {
            console.error("Error cancelando:", error);
            Alert.alert("Error", "No se pudo cancelar la cita.");
          } finally {
            setLoading(false);
          }
        }
      }
    ]);
  };

  return {
    appointment,
    diagnosis,
    notes,
    loading,
    isFinalized,
    setDiagnosis,
    setNotes,
    handleFinishConsultation,
    handleCancelAppointment, // <-- EXPORTADO
  };
};