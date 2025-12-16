import { useState, useEffect } from "react";
import { Alert } from "react-native";
import { collection, query, where, getDocs, orderBy } from "firebase/firestore";
import { db } from "../services/firebaseConfig";
import { useNavigation } from "@react-navigation/native";

export const usePatientHistoryViewModel = () => { // <--- Aseguramos la exportación
  const navigation = useNavigation();
  const [loading, setLoading] = useState(false);
  const [patients, setPatients] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredPatients, setFilteredPatients] = useState([]); // <--- Inicializado como array vacío

  useEffect(() => {
    // 1. Cargar todos los pacientes al inicio
    fetchAllPatients();
  }, []);

  useEffect(() => {
    // 2. Filtrar la lista cuando cambia el término de búsqueda
    if (searchTerm === "") {
      setFilteredPatients(patients);
      return;
    }

    const lowerCaseSearch = searchTerm.toLowerCase();
    const results = patients.filter(patient =>
      (patient.name?.toLowerCase() || "").includes(lowerCaseSearch) ||
      (patient.email?.toLowerCase() || "").includes(lowerCaseSearch)
    );
    setFilteredPatients(results);

  }, [searchTerm, patients]);

  // Función para obtener todos los usuarios con rol 'patient'
  const fetchAllPatients = async () => {
    setLoading(true);
    try {
      // Query que requiere índice: Filtrar por rol y luego ordenar por nombre
      // Firebase NO permite filtrar y ordenar por campos diferentes sin un índice.
      const q = query(
        collection(db, "users"),
        where("role", "==", "patient"),
        orderBy("name") // ESTE ES EL CAMPO QUE NECESITA EL ÍNDICE COMPUESTO
      );
      
      const querySnapshot = await getDocs(q);
      const patientList = [];

      querySnapshot.forEach((doc) => {
        patientList.push({ 
          id: doc.id,
          ...doc.data(),
          name: doc.data().name || doc.data().email.split('@')[0], 
        });
      });
      
      setPatients(patientList);
      setFilteredPatients(patientList);

    } catch (error) {
      console.error("Error al cargar pacientes:", error);
      // Solo mostramos el error si no es el error de índice conocido (ya que el usuario debe arreglarlo)
      if (!error.message.includes("The query requires an index")) {
        Alert.alert("Error", "No se pudo cargar el directorio de pacientes.");
      } else {
        Alert.alert("ERROR DE CONFIGURACIÓN", "El sistema no está indexado. Abre el enlace de la terminal para arreglar Firebase.");
      }
    } finally {
      setLoading(false);
    }
  };

 const handleSelectPatient = (patient) => {
  // Aseguramos pasar el ID (UID), el Nombre y el Email para el header.
  navigation.navigate("PatientMedicalHistory", { 
      patientId: patient.id,
      patientName: patient.name,
      patientEmail: patient.email // <-- Asegúrate de pasar el email
  });
};

  return {
    loading,
    searchTerm,
    setSearchTerm,
    filteredPatients,
    handleSelectPatient,
    refreshPatients: fetchAllPatients
  };
};