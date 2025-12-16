import React from "react";
import { View, StyleSheet, Pressable, ScrollView, Image } from "react-native";
import { Text, Card, Avatar, IconButton } from "react-native-paper";
import { LinearGradient } from "expo-linear-gradient";
import { useNavigation } from "@react-navigation/native";
import { useDoctorDashboardViewModel } from "../viewmodels/DoctorDashboardViewModel";
import { AppTheme } from "../theme/AppTheme";

const DoctorDashboardView = () => {
  const navigation = useNavigation();
  const { user, stats, handleLogout } = useDoctorDashboardViewModel();

  return (
    <LinearGradient colors={AppTheme.colors.background} style={styles.container}>
      <ScrollView contentContainerStyle={{ paddingBottom: 20 }}>
        
        {/* 1. HEADER DEL DOCTOR */}
        <View style={styles.header}>
          <View>
            <Text style={styles.welcomeText}>DASHBOARD MÉDICO</Text>
            <Text style={styles.doctorName}>Dr. {user?.displayName || "Especialista"}</Text>
          </View>
          <Pressable onPress={() => navigation.navigate("Profile")}>
            <Avatar.Image
              size={55}
              source={{ uri: user?.photoURL || "https://cdn-icons-png.flaticon.com/512/3774/3774299.png" }}
              style={styles.avatar}
            />
          </Pressable>
        </View>

        {/* 2. TARJETA PRINCIPAL: AGENDA DEL DÍA */}
        <View style={styles.section}>
            <Text style={styles.sectionTitle}>AGENDA DE HOY</Text>
            
            {/* Navegamos al STACK de Agenda */}
            <Pressable onPress={() => navigation.navigate("AgendaStack")}>
                <Card style={styles.agendaCard}>
                    <LinearGradient
                        colors={['rgba(3, 218, 198, 0.1)', 'rgba(3, 218, 198, 0.05)']}
                        style={styles.agendaGradient}
                    >
                        <View style={styles.agendaContent}>
                            <View>
                                <Text style={styles.agendaTitle}>Citas para Hoy</Text>
                                <Text style={styles.agendaSubtitle}>Tienes {stats.todayAppointments} consultas confirmadas.</Text>
                            </View>
                            <View style={styles.iconBox}>
                                <Text style={styles.countText}>{stats.todayAppointments}</Text>
                            </View>
                        </View>
                        
                        <View style={styles.statusRow}>
                            <View style={styles.statusBadge}>
                                <Text style={styles.statusText}>VER DETALLES</Text>
                            </View>
                            <Text style={styles.tapText}>Toca para gestionar la lista →</Text>
                        </View>
                    </LinearGradient>
                </Card>
            </Pressable>
        </View>

        {/* 3. ESTADÍSTICAS RÁPIDAS */}
        <Text style={styles.sectionTitle}>ESTADÍSTICAS</Text>
        <View style={styles.statsContainer}>
            <Card style={styles.statCard}>
                <IconButton icon="clipboard-text-clock" iconColor={AppTheme.colors.primary} size={30} style={{margin: 0}} />
                <Text style={styles.statValue}>{stats.pendingCitas}</Text>
                <Text style={styles.statLabel}>Citas Pendientes</Text>
            </Card>
            <Card style={styles.statCard}>
                <IconButton icon="account-group" iconColor={AppTheme.colors.secondary} size={30} style={{margin: 0}} />
                <Text style={styles.statValue}>{stats.totalPatients}+</Text>
                <Text style={styles.statLabel}>Pacientes</Text>
            </Card>
        </View>


        {/* 4. GRID DE ACCIONES (Rutas a otros Tabs) */}
        <Text style={styles.sectionTitle}>HERRAMIENTAS RÁPIDAS</Text>
        <View style={styles.gridContainer}>
            
            {/* Botón Pacientes (Ruta al STACK de Historial) */}
            <Pressable 
                style={styles.gridButton} 
                onPress={() => navigation.navigate("HistoryStack")}
            >
                <View style={[styles.iconCircle, { backgroundColor: 'rgba(187, 134, 252, 0.1)' }]}>
                    <IconButton icon="folder-account" iconColor={AppTheme.colors.primary} size={30} />
                </View>
                <Text style={styles.gridLabel}>Directorio</Text>
            </Pressable>

            {/* Botón Mi Perfil */}
            <Pressable 
                style={styles.gridButton} 
                onPress={() => navigation.navigate("Profile")}
            >
                <View style={[styles.iconCircle, { backgroundColor: 'rgba(255, 255, 255, 0.1)' }]}>
                    <IconButton icon="doctor" iconColor="#FFF" size={30} />
                </View>
                <Text style={styles.gridLabel}>Mi Perfil</Text>
            </Pressable>
        </View>

        {/* 5. LOGOUT */}
        <Pressable onPress={handleLogout} style={styles.logoutButton}>
            <Text style={styles.logoutText}>CERRAR SESIÓN</Text>
        </Pressable>

      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 50 },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 30 },
  welcomeText: { color: AppTheme.colors.secondary, fontSize: 12, fontWeight: "bold", letterSpacing: 1, marginBottom: 5 },
  doctorName: { color: "#FFF", fontSize: 24, fontWeight: "bold" },
  avatar: { backgroundColor: AppTheme.colors.primary, borderWidth: 2, borderColor: AppTheme.colors.secondary },

  section: { marginBottom: 20 },
  sectionTitle: { color: "#888", fontSize: 12, fontWeight: "bold", marginBottom: 15, letterSpacing: 1, paddingLeft: 5 },

  // TARJETA DE AGENDA (HERO)
  agendaCard: {
      backgroundColor: AppTheme.colors.card,
      borderRadius: 20,
      overflow: 'hidden',
      borderWidth: 1,
      borderColor: AppTheme.colors.secondary
  },
  agendaGradient: { padding: 20 },
  agendaContent: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  agendaTitle: { color: "#FFF", fontSize: 22, fontWeight: "bold" },
  agendaSubtitle: { color: "#CCC", fontSize: 14 },
  iconBox: { 
      backgroundColor: AppTheme.colors.secondary, 
      borderRadius: 15, 
      width: 50, 
      height: 50, 
      justifyContent: 'center', 
      alignItems: 'center' 
  },
  countText: {
      color: "#000",
      fontWeight: 'bold',
      fontSize: 20
  },
  statusRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  statusBadge: { backgroundColor: 'rgba(3, 218, 198, 0.2)', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 8 },
  statusText: { color: AppTheme.colors.secondary, fontSize: 10, fontWeight: "bold" },
  tapText: { color: "#888", fontSize: 12, fontStyle: "italic" },

  // STATS
  statsContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 30
  },
  statCard: {
      width: '48%',
      backgroundColor: AppTheme.colors.card,
      padding: 15,
      borderRadius: 15,
      alignItems: 'center',
      borderWidth: 1,
      borderColor: 'rgba(255,255,255,0.05)'
  },
  statValue: {
      color: '#FFF',
      fontSize: 24,
      fontWeight: 'bold',
      marginTop: 5
  },
  statLabel: {
      color: AppTheme.colors.textSecondary,
      fontSize: 12,
      textAlign: 'center'
  },

  // GRID
  gridContainer: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" },
  gridButton: { width: "48%", backgroundColor: AppTheme.colors.card, borderRadius: 20, padding: 20, alignItems: "center", marginBottom: 15, borderWidth: 1, borderColor: 'rgba(255,255,255,0.05)' },
  iconCircle: { width: 60, height: 60, borderRadius: 30, justifyContent: "center", alignItems: "center", marginBottom: 10 },
  gridLabel: { color: "#FFF", fontWeight: "bold", fontSize: 14 },

  // LOGOUT
  logoutButton: { 
      marginTop: 10, 
      alignItems: "center", 
      padding: 15, 
      borderWidth: 1, 
      borderColor: AppTheme.colors.accent, 
      borderRadius: 30 
  },
  logoutText: { color: AppTheme.colors.accent, fontWeight: "bold" }
});

export default DoctorDashboardView;