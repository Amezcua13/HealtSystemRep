import React, { useRef } from "react";
import { View, StyleSheet, FlatList, Pressable, Animated, RefreshControl } from "react-native";
import { Text, Card, Avatar, Badge, IconButton, ActivityIndicator } from "react-native-paper";
import { useNavigation } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import { useAppointmentViewModel } from "../viewmodels/AppointmentViewModel";
import { AppTheme } from "../theme/AppTheme"; // <--- Importamos el tema

const AppointmentView = () => {
  const { appointments, loading, cargarCitas, eliminarCita } = useAppointmentViewModel();
  const navigation = useNavigation();
  const scaleValue = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleValue, { toValue: 0.95, useNativeDriver: true }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleValue, { toValue: 1, useNativeDriver: true }).start();
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "finalizada": return AppTheme.colors.secondary; // Verde Neón
      case "pendiente": return "#FFA000"; // Naranja
      case "confirmada": return AppTheme.colors.primary; // Morado
      default: return AppTheme.colors.textSecondary;
    }
  };

  return (
    <LinearGradient colors={AppTheme.colors.background} style={styles.container}>
      
      {/* HEADER */}
      <View style={styles.header}>
        <IconButton 
            icon="arrow-left" 
            iconColor="#FFF" 
            size={28} 
            onPress={() => navigation.goBack()} 
            style={{ marginLeft: -10 }}
        />
        <Text style={styles.titulo}>Mis Citas Activas</Text>
      </View>

      {loading ? (
        <View style={styles.center}>
            <ActivityIndicator size="large" color={AppTheme.colors.primary} />
            <Text style={{color: AppTheme.colors.textSecondary, marginTop: 10}}>Cargando agenda...</Text>
        </View>
      ) : appointments.length > 0 ? (
        <FlatList
          data={appointments}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingBottom: 20 }}
          refreshControl={
            <RefreshControl refreshing={loading} onRefresh={cargarCitas} tintColor={AppTheme.colors.primary} />
          }
          renderItem={({ item }) => (
            <Card style={styles.card}>
              <View style={styles.cardHeader}>
                <View style={{flexDirection: 'row', alignItems: 'center'}}>
                    <Avatar.Icon size={40} icon="doctor" style={{backgroundColor: 'rgba(255,255,255,0.1)'}} />
                    <View style={{marginLeft: 10}}>
                        <Text style={styles.doctorName}>Dr. {item.doctor}</Text>
                        <Text style={styles.specialty}>Consulta General</Text>
                    </View>
                </View>
                <Badge style={{backgroundColor: getStatusColor(item.status), fontWeight: 'bold'}}>
                    {item.status?.toUpperCase()}
                </Badge>
              </View>

              <Card.Content style={{ marginTop: 15 }}>
                <View style={styles.infoRow}>
                    <View style={styles.infoItem}>
                        <IconButton icon="calendar" iconColor={AppTheme.colors.secondary} size={20} />
                        <Text style={styles.infoText}>{item.date}</Text>
                    </View>
                    <View style={styles.infoItem}>
                        <IconButton icon="clock-outline" iconColor={AppTheme.colors.primary} size={20} />
                        <Text style={styles.infoText}>{item.time}</Text>
                    </View>
                </View>
              </Card.Content>

              <Card.Actions style={{justifyContent: 'flex-end', borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.1)', paddingTop: 10}}>
                <Pressable onPress={() => eliminarCita(item.id)}>
                    <Text style={styles.cancelText}>CANCELAR</Text>
                </Pressable>
              </Card.Actions>
            </Card>
          )}
        />
      ) : (
        <View style={styles.emptyContainer}>
            <Avatar.Icon icon="calendar-blank" size={80} style={{backgroundColor: 'rgba(255,255,255,0.05)'}} color={AppTheme.colors.textSecondary} />
            <Text style={styles.noAppointments}>No tienes citas pendientes.</Text>
            <Pressable onPress={() => navigation.navigate("NewAppointment")} style={styles.addButton}>
                <Text style={styles.addButtonText}>AGENDAR AHORA</Text>
            </Pressable>
        </View>
      )}

    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 50 },
  header: { flexDirection: "row", alignItems: "center", marginBottom: 20 },
  titulo: { fontSize: 24, fontWeight: "bold", color: AppTheme.colors.textPrimary, marginLeft: 10 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  
  card: {
    backgroundColor: AppTheme.colors.card, // Fondo oscuro
    borderRadius: 15,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingTop: 15
  },
  doctorName: { fontSize: 16, fontWeight: "bold", color: AppTheme.colors.textPrimary },
  specialty: { fontSize: 12, color: AppTheme.colors.textSecondary },
  
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 5 },
  infoItem: { flexDirection: 'row', alignItems: 'center' },
  infoText: { color: AppTheme.colors.textPrimary, fontWeight: '500' },

  cancelText: { color: AppTheme.colors.accent, fontWeight: "bold", marginRight: 10 },

  emptyContainer: { flex: 1, justifyContent: "center", alignItems: "center" },
  noAppointments: { color: AppTheme.colors.textSecondary, fontSize: 16, marginTop: 20 },
  addButton: { 
      marginTop: 20, 
      backgroundColor: 'rgba(3, 218, 198, 0.1)', 
      paddingVertical: 10, 
      paddingHorizontal: 20, 
      borderRadius: 20,
      borderWidth: 1,
      borderColor: AppTheme.colors.secondary
  },
  addButtonText: { color: AppTheme.colors.secondary, fontWeight: 'bold' }
});

export default AppointmentView;