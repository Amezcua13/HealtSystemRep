import React, { useRef } from "react";
import { View, StyleSheet, FlatList, Pressable, Animated, RefreshControl } from "react-native";
import { Text, Card, Avatar, Badge, IconButton, ActivityIndicator, Searchbar } from "react-native-paper";
import { useNavigation } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import { useDoctorAppointmentsViewModel } from "../viewmodels/DoctorAppointmentsViewModel";
import { AppTheme } from "../theme/AppTheme";

const DoctorAppointmentsView = () => {
  const navigation = useNavigation();
  const { appointments, loading, refreshing, onRefresh, goToDetail } = useDoctorAppointmentsViewModel();
  
  // Animación simple para las tarjetas
  const scaleValue = useRef(new Animated.Value(1)).current;

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "pendiente": return AppTheme.colors.secondary; // Verde Neón (Prioridad)
      case "finalizada": return "#2E7D32"; // Verde Oscuro
      case "cancelada": return AppTheme.colors.accent; // Rojo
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
        <View>
            <Text style={styles.titulo}>Agenda Médica</Text>
            <Text style={styles.subtitulo}>Gestión de Pacientes</Text>
        </View>
      </View>

      {/* LISTA DE CITAS */}
      {loading && !refreshing ? (
        <View style={styles.center}>
            <ActivityIndicator size="large" color={AppTheme.colors.secondary} />
            <Text style={{color: '#888', marginTop: 10}}>Sincronizando agenda...</Text>
        </View>
      ) : appointments.length > 0 ? (
        <FlatList
          data={appointments}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingBottom: 20 }}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={AppTheme.colors.secondary} />
          }
          renderItem={({ item }) => {
            const isPending = item.status === 'pendiente';
            const color = getStatusColor(item.status);

            return (
              <Card style={[styles.card, isPending && styles.activeCard]}>
                <View style={styles.cardRow}>
                    
                    {/* Columna Izq: Hora */}
                    <View style={styles.timeColumn}>
                        <Text style={styles.timeText}>{item.time}</Text>
                        <Text style={styles.dateText}>{item.date}</Text>
                    </View>

                    {/* Columna Central: Info Paciente */}
                    <View style={styles.infoColumn}>
                        <Text style={styles.patientName}>{item.patient}</Text>
                        <Badge 
                            style={{backgroundColor: color, alignSelf: 'flex-start', fontWeight: 'bold'}}
                            size={22}
                        >
                            {item.status?.toUpperCase()}
                        </Badge>
                    </View>

                    {/* Columna Der: Acción */}
                    <View style={styles.actionColumn}>
                        {isPending ? (
                            <Pressable 
                                onPress={() => goToDetail(item)}
                                style={styles.attendButton}
                            >
                                <IconButton icon="stethoscope" iconColor="#000" size={20} />
                                <Text style={styles.attendButtonText}>ATENDER</Text>
                            </Pressable>
                        ) : (
                            <IconButton 
                                icon="eye" 
                                iconColor={AppTheme.colors.textSecondary} 
                                onPress={() => goToDetail(item)}
                            />
                        )}
                    </View>
                </View>
              </Card>
            );
          }}
        />
      ) : (
        <View style={styles.emptyContainer}>
            <Avatar.Icon icon="calendar-check" size={80} style={{backgroundColor: 'rgba(255,255,255,0.05)'}} color={AppTheme.colors.textSecondary} />
            <Text style={styles.noDataText}>No tienes citas programadas.</Text>
            <Text style={styles.subText}>Disfruta tu tiempo libre, Doc.</Text>
        </View>
      )}

    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 50 },
  header: { flexDirection: "row", alignItems: "center", marginBottom: 20 },
  titulo: { fontSize: 24, fontWeight: "bold", color: "#FFFFFF", marginLeft: 5 },
  subtitulo: { fontSize: 12, color: AppTheme.colors.textSecondary, marginLeft: 5 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },

  // TARJETA DE CITA
  card: {
    backgroundColor: AppTheme.colors.card,
    borderRadius: 15,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  activeCard: {
      borderColor: AppTheme.colors.secondary, // Borde verde si está pendiente
      backgroundColor: 'rgba(3, 218, 198, 0.05)'
  },
  cardRow: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: 15
  },
  
  // Columnas
  timeColumn: {
      alignItems: 'center',
      borderRightWidth: 1,
      borderRightColor: 'rgba(255,255,255,0.1)',
      paddingRight: 15,
      marginRight: 15
  },
  timeText: { fontSize: 18, fontWeight: 'bold', color: '#FFF' },
  dateText: { fontSize: 10, color: '#888' },

  infoColumn: { flex: 1 },
  patientName: { fontSize: 16, fontWeight: 'bold', color: '#FFF', marginBottom: 5 },

  actionColumn: { alignItems: 'flex-end' },
  
  // Botón Atender
  attendButton: {
      backgroundColor: AppTheme.colors.secondary,
      borderRadius: 10,
      alignItems: 'center',
      justifyContent: 'center',
      paddingBottom: 5,
      width: 60
  },
  attendButtonText: { fontSize: 8, fontWeight: 'bold', color: '#000', marginTop: -5 },

  // Empty State
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  noDataText: { color: '#FFF', fontSize: 18, fontWeight: 'bold', marginTop: 20 },
  subText: { color: '#888', marginTop: 5 },
});

export default DoctorAppointmentsView;