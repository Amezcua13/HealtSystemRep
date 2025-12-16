import { useState, useEffect } from "react";
import { Alert } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import { collection, query, where, getDocs, orderBy } from "firebase/firestore";
import { db } from "../services/firebaseConfig";

export const usePatientMedicalHistoryViewModel = () => {
    const navigation = useNavigation();
    const route = useRoute();
    
    // Recibimos el ID y el nombre del paciente desde la pantalla anterior (PatientHistoryView)
    const { patientId, patientName, patientEmail } = route.params || {};

    const [loading, setLoading] = useState(true);
    const [history, setHistory] = useState([]);
    
    // Datos del paciente a mostrar en el header
    const patientData = {
        name: patientName || "Paciente Desconocido",
        email: patientEmail || "N/A",
        id: patientId
    };

    useEffect(() => {
        if (patientId) {
            fetchPatientHistory();
        } else {
            setLoading(false);
            Alert.alert("Error", "No se encontró el ID del paciente.");
        }
    }, [patientId]);

    const fetchPatientHistory = async () => {
        setLoading(true);
        try {
            // Consulta: Traer todas las citas del paciente, ordenadas de la más reciente a la más antigua
            const q = query(
                collection(db, "appointments"),
                where("userId", "==", patientId), // userId es el UID del paciente
                orderBy("date", "desc"), // Ordenar por fecha descendente
                orderBy("time", "desc")
            );

            const querySnapshot = await getDocs(q);
            const historyList = [];

            querySnapshot.forEach((doc) => {
                historyList.push({ 
                    id: doc.id,
                    ...doc.data()
                });
            });
            
            setHistory(historyList);

        } catch (error) {
            console.error("Error cargando historial médico:", error);
            Alert.alert("Error", "No se pudo cargar el historial del paciente.");
        } finally {
            setLoading(false);
        }
    };

    return {
        loading,
        patientData,
        history
    };
};