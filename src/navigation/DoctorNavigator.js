import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createStackNavigator } from "@react-navigation/stack";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { AppTheme } from "../theme/AppTheme";

// Importación de Vistas del Doctor
import DoctorDashboardView from "../views/DoctorDashboardView";
import DoctorAppointmentsView from "../views/DoctorAppointmentsView";
import AppointmentDetailsView from "../views/AppointmentDetailsView";
import PatientHistoryView from "../views/PatientHistoryView";
import PatientMedicalHistoryView from "../views/PatientMedicalHistoryView"; // <-- ESTA IMPORTACIÓN DEBE EXISTIR
import DoctorProfileView from "../views/DoctorProfileView";

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

// --- 1. STACK ANIDADO: AGENDA ---
function AppointmentsStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="DoctorAppointmentsList" component={DoctorAppointmentsView} />
      <Stack.Screen name="AppointmentDetails" component={AppointmentDetailsView} />
    </Stack.Navigator>
  );
}

// --- 2. STACK ANIDADO: HISTORIAL DE PACIENTES (EL CAMBIO IMPORTANTE) ---
function PatientHistoryStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {/* 2.1 Directorio: Vista de Búsqueda (Página principal del Tab) */}
      <Stack.Screen name="PatientDirectory" component={PatientHistoryView} />
      {/* 2.2 Historial Médico: Vista del Detalle (Página anidada) */}
      <Stack.Screen name="PatientMedicalHistory" component={PatientMedicalHistoryView} /> 
    </Stack.Navigator>
  );
}

// --- 3. NAVEGADOR PRINCIPAL DEL DOCTOR (TABS) ---
const DoctorNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: AppTheme.colors.secondary,
        tabBarInactiveTintColor: "#666", 
        tabBarStyle: { 
            backgroundColor: "#1E1E1E",
            borderTopColor: '#333',
            height: 60,
            paddingBottom: 5,
            paddingTop: 5
        },
        tabBarLabelStyle: {
            fontSize: 10,
            fontWeight: 'bold',
            marginBottom: 5
        },
        tabBarIcon: ({ color, size }) => {
          let iconName;
          let label = route.name;
          // Definición de iconos
          if (label === 'Dashboard') iconName = 'view-dashboard';
          else if (label === 'AgendaStack') iconName = 'calendar-clock';
          else if (label === 'HistoryStack') iconName = 'folder-account';
          else if (label === 'Profile') iconName = 'doctor';
          return <MaterialCommunityIcons name={iconName} color={color} size={24} />;
        },
      })}
    >
      <Tab.Screen name="Dashboard" component={DoctorDashboardView} options={{ tabBarLabel: 'Inicio' }} />
      
      <Tab.Screen name="AgendaStack" component={AppointmentsStack} options={{ tabBarLabel: 'Agenda' }} />
      
      {/* USAMOS EL STACK DEL HISTORIAL */}
      <Tab.Screen 
        name="HistoryStack" 
        component={PatientHistoryStack} 
        options={{ tabBarLabel: 'Pacientes' }} 
      />
      
      <Tab.Screen name="Profile" component={DoctorProfileView} options={{ tabBarLabel: 'Perfil' }} />
    </Tab.Navigator>
  );
};

export default DoctorNavigator;