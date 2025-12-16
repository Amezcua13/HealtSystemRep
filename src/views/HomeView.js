import React from "react";
import { View, StyleSheet, ScrollView, Pressable, Animated } from "react-native";
import { Text, Card, Avatar, IconButton, ActivityIndicator } from "react-native-paper";
import { LinearGradient } from "expo-linear-gradient";
import { useNavigation } from "@react-navigation/native";
import { useHomeViewModel } from "../viewmodels/HomeViewModel"; // <-- Usamos tu ViewModel
import { AppTheme } from "../theme/AppTheme";

const HomeView = () => {
  const navigation = useNavigation();
  const { user, saludo, nextAppointment, handleLogout, loading } = useHomeViewModel();

  const handleNavigation = (screenName) => {
      navigation.navigate(screenName);
  };
  
  // Animación simple para los botones (efecto hover/press)
  const animatedValue = new Animated.Value(1);
  const handlePressIn = () => {
    Animated.spring(animatedValue, { toValue: 0.95, useNativeDriver: true }).start();
  };
  const handlePressOut = () => {
    Animated.spring(animatedValue, { toValue: 1, useNativeDriver: true }).start();
  };

  return (
    <LinearGradient colors={AppTheme.colors.background} style={styles.container}>
      <ScrollView contentContainerStyle={{ paddingBottom: 30 }}>
        
        {/* 1. HEADER Y SALUDO */}
        <View style={styles.header}>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <Avatar.Icon size={50} icon="account" style={{backgroundColor: AppTheme.colors.primary}} color="#FFF" />
            <View style={{marginLeft: 15}}>
              <Text style={styles.saludoText}>{saludo}</Text>
              <Text style={styles.userName}>{user?.displayName || "Usuario"}</Text>
            </View>
          </View>
          <IconButton 
            icon="logout" 
            iconColor={AppTheme.colors.accent} 
            size={28} 
            onPress={handleLogout} 
          />
        </View>

        {/* 2. TARJETA DE PRÓXIMA CITA */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>TU PRÓXIMA CITA</Text>
          
          {loading ? (
              <Card style={styles.loadingCard}>
                  <ActivityIndicator size="small" color={AppTheme.colors.secondary} />
                  <Text style={styles.loadingText}>Buscando tu agenda...</Text>
              </Card>
          ) : nextAppointment ? (
            <Card style={styles.appointmentCard}>
              <LinearGradient
                  colors={['rgba(187, 134, 252, 0.2)', 'rgba(187, 134, 252, 0.05)']}
                  style={styles.gradientBox}
              >
                  <View style={styles.cardHeader}>
                      <Text style={styles.nextAppointmentLabel}>CON {nextAppointment.doctor || 'Doctor Asignado'}</Text>
                      <IconButton icon="calendar-clock" iconColor={AppTheme.colors.primary} size={30} style={{margin: -5}} />
                  </View>

                  <View style={styles.detailRow}>
                      <View style={styles.detailItem}>
                          <Text style={styles.detailLabel}>FECHA</Text>
                          <Text style={styles.detailValue}>{nextAppointment.date}</Text>
                      </View>
                      <View style={styles.detailItem}>
                          <Text style={styles.detailLabel}>HORA</Text>
                          <Text style={styles.detailValue}>{nextAppointment.time}</Text>
                      </View>
                  </View>

                  <Pressable 
                    onPress={() => handleNavigation('Appointments')} 
                    style={styles.manageButton}
                  >
                      <Text style={styles.manageButtonText}>GESTIONAR MIS CITAS</Text>
                  </Pressable>
              </LinearGradient>
            </Card>
          ) : (
            <Card style={styles.noAppointmentCard}>
                <View style={{alignItems: 'center'}}>
                    <IconButton icon="calendar-remove" iconColor={AppTheme.colors.accent} size={40} />
                    <Text style={styles.noAppointmentText}>No tienes citas pendientes.</Text>
                    <Pressable onPress={() => handleNavigation('NewAppointment')} style={styles.scheduleButton}>
                        <Text style={styles.scheduleButtonText}>AGENDAR AHORA</Text>
                    </Pressable>
                </View>
            </Card>
          )}
        </View>

        {/* 3. ACCIONES RÁPIDAS (GRID) */}
        <Text style={styles.sectionTitle}>ACCIONES RÁPIDAS</Text>
        <View style={styles.gridContainer}>
          
            {/* Agendar Cita */}
            <Pressable 
                onPress={() => handleNavigation('NewAppointment')} 
                style={styles.gridButton}
            >
                <IconButton icon="calendar-plus" iconColor={AppTheme.colors.secondary} size={35} />
                <Text style={styles.gridLabel}>Agendar Cita</Text>
            </Pressable>

            {/* Mis Citas */}
            <Pressable 
                onPress={() => handleNavigation('Appointments')} 
                style={styles.gridButton}
            >
                <IconButton icon="calendar-check" iconColor={AppTheme.colors.primary} size={35} />
                <Text style={styles.gridLabel}>Mis Citas</Text>
            </Pressable>

            {/* Historial Médico */}
            <Pressable 
                onPress={() => handleNavigation('History')} 
                style={styles.gridButton}
            >
                <IconButton icon="file-document-outline" iconColor="#FFF" size={35} />
                <Text style={styles.gridLabel}>Historial</Text>
            </Pressable>
            
            {/* Perfil */}
            <Pressable 
                onPress={() => handleNavigation('Profile')} 
                style={styles.gridButton}
            >
                <IconButton icon="account-circle-outline" iconColor="#888" size={35} />
                <Text style={styles.gridLabel}>Perfil</Text>
            </Pressable>

        </View>

      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 50 },
  header: { 
    flexDirection: "row", 
    justifyContent: "space-between", 
    alignItems: "center", 
    marginBottom: 20 
  },
  saludoText: { fontSize: 14, color: AppTheme.colors.textSecondary, fontWeight: "bold" },
  userName: { fontSize: 24, fontWeight: "bold", color: "#FFFFFF" },
  
  section: { marginBottom: 30 },
  sectionTitle: { color: "#888", fontSize: 12, fontWeight: "bold", marginBottom: 15, letterSpacing: 1, paddingLeft: 5 },

  // Tarjeta de Próxima Cita
  appointmentCard: {
    backgroundColor: AppTheme.colors.card,
    borderRadius: 20,
    overflow: 'hidden',
  },
  gradientBox: { padding: 20, borderWidth: 1, borderColor: AppTheme.colors.primary },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  nextAppointmentLabel: { color: AppTheme.colors.primary, fontSize: 12, fontWeight: 'bold', letterSpacing: 1 },
  
  detailRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  detailItem: { flex: 1, marginRight: 10 },
  detailLabel: { color: AppTheme.colors.textSecondary, fontSize: 10, fontWeight: 'bold', marginBottom: 5 },
  detailValue: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },

  manageButton: { 
    backgroundColor: AppTheme.colors.secondary, 
    padding: 12, 
    borderRadius: 10, 
    alignItems: 'center' 
  },
  manageButtonText: { color: '#000', fontWeight: 'bold', fontSize: 14 },

  // Estado Sin Citas
  noAppointmentCard: {
    backgroundColor: AppTheme.colors.card,
    padding: 25,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: AppTheme.colors.accent,
    alignItems: 'center'
  },
  noAppointmentText: { color: '#FFF', fontSize: 16, marginBottom: 15 },
  scheduleButton: { 
    backgroundColor: AppTheme.colors.primary, 
    paddingHorizontal: 20, 
    paddingVertical: 10, 
    borderRadius: 30 
  },
  scheduleButtonText: { color: '#FFF', fontWeight: 'bold' },
  
  // Estado de Carga
  loadingCard: {
    backgroundColor: AppTheme.colors.card,
    padding: 25,
    borderRadius: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)'
  },
  loadingText: { color: AppTheme.colors.textSecondary, marginTop: 10 },

  // GRID
  gridContainer: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" },
  gridButton: { 
    width: "48%", 
    backgroundColor: AppTheme.colors.card, 
    borderRadius: 20, 
    padding: 20, 
    alignItems: "center", 
    marginBottom: 15,
    borderWidth: 1, 
    borderColor: 'rgba(255,255,255,0.05)'
  },
  gridLabel: { color: "#FFF", fontWeight: "bold", fontSize: 14, marginTop: 5 },
});

export default HomeView;