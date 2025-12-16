import { useState, useEffect } from "react";
import { Alert } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { 
    auth, 
    db // <-- Asegúrate de que 'db' se exporte desde firebaseConfig
} from "../services/firebaseConfig"; 
import { signOut } from "firebase/auth";
import { 
    collection, 
    query, 
    where, 
    getDocs, 
    Timestamp // Necesario para trabajar con fechas de Firestore
} from "firebase/firestore";

// Función auxiliar para obtener el inicio y el fin del día actual como Timestamps de Firebase
const getTodayTimestamps = () => {
    const startOfToday = new Date();
    // Establecer a 00:00:00 del día de hoy
    startOfToday.setHours(0, 0, 0, 0);

    const endOfToday = new Date();
    // Establecer a 23:59:59 del día de hoy
    endOfToday.setHours(23, 59, 59, 999);

    return {
        start: Timestamp.fromDate(startOfToday),
        end: Timestamp.fromDate(endOfToday),
    };
};

export const useDoctorDashboardViewModel = () => {
    const navigation = useNavigation();
    const user = auth.currentUser;
    
    // Estados para las estadísticas dinámicas
    const [loading, setLoading] = useState(true);
    const [todayAppointments, setTodayAppointments] = useState(0);
    const [pendingCitas, setPendingCitas] = useState(0);
    const [totalPatients, setTotalPatients] = useState(0);

    const fetchStats = async () => {
        setLoading(true);
        if (!user?.uid) {
            setLoading(false);
            return;
        }

        try {
            const now = Timestamp.now();
            const { start, end } = getTodayTimestamps();

            // --- 1. TOTAL PACIENTES ---
            const qPatients = query(
                collection(db, "users"), 
                where("role", "==", "patient")
            );
            const patientsSnapshot = await getDocs(qPatients);
            setTotalPatients(patientsSnapshot.size);

            // --- 2. CITAS PENDIENTES (Futuras, no finalizadas) ---
            const qPending = query(
                collection(db, "appointments"),
                where("doctorId", "==", user.uid),
                where("datetime", ">=", now), // Citas que aún no han pasado
                where("status", "==", "pending") // Asume este estado
            );
            const pendingSnapshot = await getDocs(qPending);
            setPendingCitas(pendingSnapshot.size);

            // --- 3. CITAS PARA HOY ---
            const qToday = query(
                collection(db, "appointments"),
                where("doctorId", "==", user.uid),
                where("datetime", ">=", start), // Desde el inicio del día
                where("datetime", "<=", end)    // Hasta el final del día
            );
            const todaySnapshot = await getDocs(qToday);
            setTodayAppointments(todaySnapshot.size);
            
        } catch (error) {
            console.error("Error al obtener estadísticas del dashboard:", error);
            // Mostrar error de índice si ocurre
            if (error.message.includes("The query requires an index")) {
                Alert.alert("ERROR DE CONFIGURACIÓN", "El sistema necesita un índice de Firebase. Revisa el enlace en la terminal para crearlo.");
            } else {
                Alert.alert("Error de Firebase", "No se pudieron cargar las estadísticas.");
            }
        } finally {
            setLoading(false);
        }
    };

    // Efecto que se ejecuta al cargar el componente
    useEffect(() => {
        if (user?.uid) {
            fetchStats();
        }
    }, [user?.uid]);
    
    const handleLogout = () => {
        Alert.alert("Cerrar Sesión", "¿Estás seguro de que deseas salir?", [
            { text: "Cancelar", style: "cancel" },
            { 
                text: "Salir", 
                style: "destructive", 
                onPress: async () => {
                    try {
                        await signOut(auth);
                        // Reset seguro para salir del DoctorNavigator y volver al Stack principal
                        navigation.reset({ index: 0, routes: [{ name: "Login" }] });
                    } catch (error) {
                        console.error("Error logout:", error);
                        Alert.alert("Error", "No se pudo cerrar sesión.");
                    }
                }
            }
        ]);
    };

    return {
        user,
        loading,
        stats: { // Devolvemos el objeto stats para que la Vista lo use fácilmente
            todayAppointments,
            pendingCitas,
            totalPatients
        },
        handleLogout,
        refreshStats: fetchStats // Permite recargar los datos manualmente (si es necesario)
    };
};