import { useState, useCallback } from "react";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { auth, db } from "../services/firebaseConfig";
import { collection, query, where, getDocs } from "firebase/firestore";

export const useDoctorAppointmentsViewModel = () => {
  const navigation = useNavigation();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  useFocusEffect(
    useCallback(() => {
      fetchAppointments();
    }, [])
  );

  const fetchAppointments = async () => {
    const user = auth.currentUser;
    if (!user) return;
    
    setLoading(true);
    try {
      // Traemos SOLO las citas asignadas a este doctor
      const q = query(
        collection(db, "appointments"), 
        where("doctorId", "==", user.uid)
      );
      
      const snapshot = await getDocs(q);
      const list = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      // Ordenamos: Primero las pendientes, luego por fecha/hora
      list.sort((a, b) => {
        if (a.status === 'pendiente' && b.status !== 'pendiente') return -1;
        if (a.status !== 'pendiente' && b.status === 'pendiente') return 1;
        return a.date.localeCompare(b.date) || a.time.localeCompare(b.time);
      });
      
      setAppointments(list);

    } catch (error) {
      console.error("Error cargando agenda:", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    fetchAppointments();
  };

  // Función para ir al detalle (donde se atiende al paciente)
  const goToDetail = (appointment) => {
    navigation.navigate("AppointmentDetails", { appointment });
  };

  return {
    appointments,
    loading,
    refreshing,
    onRefresh,
    goToDetail
  };
};