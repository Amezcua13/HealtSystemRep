import { useState, useEffect, useCallback } from "react";
import { Alert } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { db, auth } from "../services/firebaseConfig";
import { collection, addDoc, query, where, getDocs } from "firebase/firestore";

export const useNewAppointmentViewModel = () => {
    const navigation = useNavigation();

    const [date, setDate] = useState("");
    const [time, setTime] = useState("");
    const [doctor, setDoctor] = useState(""); // ID del doctor
    const [doctorName, setDoctorName] = useState(""); // Nombre para mostrar
    const [loading, setLoading] = useState(false);
    
    const [doctorsList, setDoctorsList] = useState([]);
    const [availableTimes, setAvailableTimes] = useState([]);

    useEffect(() => {
        cargarDoctores();
    }, []);

    // 1. Carga la lista de doctores activos
    const cargarDoctores = async () => {
        try {
            const q = query(collection(db, "users"), where("role", "==", "doctor"));
            const snapshot = await getDocs(q);
            
            const lista = snapshot.docs.map(doc => ({
                label: doc.data().name || "Doctor sin nombre",
                value: doc.id,
                specialty: doc.data().specialty || "General"
            }));
            
            setDoctorsList(lista);
        } catch (error) {
            console.error("Error cargando doctores:", error);
            Alert.alert("Error", "No se pudo cargar la lista de doctores.");
        }
    };

    // 2. Generador y VERIFICADOR de Horarios (Optimizado)
    const getAvailableTimes = async (selectedDate, selectedDoctorId) => {
        if (!selectedDate || !selectedDoctorId) return;

        // Generamos todos los horarios posibles (08:00 a 18:00 cada 30 min)
        const allPossibleTimes = [];
        for (let i = 8; i < 18; i++) {
            const hour = i < 10 ? `0${i}` : i;
            allPossibleTimes.push(`${hour}:00`);
            allPossibleTimes.push(`${hour}:30`);
        }

        try {
            // Consultamos citas ya existentes para ese doctor y esa fecha
            const q = query(
                collection(db, "appointments"),
                where("doctorId", "==", selectedDoctorId),
                where("date", "==", selectedDate)
            );
            const snapshot = await getDocs(q);
            const occupiedTimes = snapshot.docs.map(doc => doc.data().time);

            // Filtramos los horarios ocupados
            const available = allPossibleTimes.filter(time => 
                !occupiedTimes.includes(time)
            );

            setAvailableTimes(available);
        } catch (error) {
            console.error("Error al verificar disponibilidad:", error);
            // Si falla la consulta, mostramos todos los horarios como fallback para no bloquear al usuario
            setAvailableTimes(allPossibleTimes); 
        }
    };
    
    // 3. Maneja la selección del Doctor (Debe ser async si llama a getAvailableTimes)
    const handleSelectDoctor = async (docItem) => {
        setDoctor(docItem.value);
        setDoctorName(docItem.label);
        
        if (date) await getAvailableTimes(date, docItem.value); 
    };

    // 4. Maneja la selección de la fecha (Debe ser async si llama a getAvailableTimes)
    const handleSelectDate = async (newDate) => {
        setDate(newDate);
        if (doctor) await getAvailableTimes(newDate, doctor);
    };


    // 5. Función de Agendamiento (CORRECCIÓN CRÍTICA DE NAVEGACIÓN)
    const handleScheduleAppointment = async () => {
        if (!date || !time || !doctor) {
            Alert.alert("⚠️ Faltan Datos", "Selecciona fecha, doctor y hora.");
            return;
        }

        setLoading(true);

        try {
            await addDoc(collection(db, "appointments"), {
                userId: auth.currentUser.uid,
                patient: auth.currentUser.displayName || "Paciente",
                date,
                time,
                doctorId: doctor,
                doctor: doctorName,
                status: "pendiente",
                createdAt: new Date()
            });

            setLoading(false);

            // CORRECCIÓN CRÍTICA: La navegación se envuelve en el callback de la alerta
            Alert.alert("✅ Cita Agendada", "Tu solicitud ha sido enviada.", [
                {
                    text: "OK",
                    onPress: () => {
                        // 1. Resetear estados (limpia el formulario)
                        setDate("");
                        setTime("");
                        setDoctor("");
                        setDoctorName("");
                        // 2. Navegar a la pantalla de citas (para ver el resultado)
                        navigation.navigate("Appointments"); 
                    }
                }
            ]);

        } catch (error) {
            setLoading(false);
            console.error("Error agendando:", error);
            Alert.alert("Error", "No se pudo crear la cita.");
        }
    };

    return {
        date,
        time,
        doctor,
        doctorName, 
        doctorsList,
        availableTimes,
        loading,
        setDate: handleSelectDate, // Usamos la función que verifica horarios
        setTime,
        setDoctor: handleSelectDoctor, // Usamos la función que verifica horarios
        handleScheduleAppointment,
    };
};