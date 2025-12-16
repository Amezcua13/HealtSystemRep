import React, { useRef } from "react";
import { View, StyleSheet, FlatList, Pressable, Animated } from "react-native";
import { Text, Card, Avatar, Divider, IconButton } from "react-native-paper";
import { useNavigation } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import { useHistoryViewModel } from "../viewmodels/HistoryViewModel";
import { AppTheme } from "../theme/AppTheme"; // <--- Tema Oscuro

const HistoryView = () => {
  const { appointments, loading } = useHistoryViewModel();
  const navigation = useNavigation();
  const scaleValue = useRef(new Animated.Value(1)).current;

  // Animación del botón volver
  const handlePressIn = () => Animated.spring(scaleValue, { toValue: 0.95, useNativeDriver: true }).start();
  const handlePressOut = () => Animated.spring(scaleValue, { toValue: 1, useNativeDriver: true }).start();

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "finalizada": return AppTheme.colors.secondary; // Verde Neón
      case "cancelada": return AppTheme.colors.accent; // Rojo Suave
      default: return AppTheme.colors.textSecondary;
    }
  };

  const getStatusIcon = (status) => {
    return status?.toLowerCase() === "cancelada" ? "cancel" : "checkbox-marked-circle-outline";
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
        <Text style={styles.titulo}>Historial Clínico</Text>
      </View>

      {appointments && appointments.length > 0 ? (
        <FlatList
          data={appointments}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingBottom: 20 }}
          renderItem={({ item }) => {
            const isCancelada = item.status?.toLowerCase() === "cancelada";
            const color = getStatusColor(item.status);

            return (
              <Card style={[styles.card, isCancelada && { opacity: 0.6 }]}>
                <View style={styles.cardHeader}>
                    <View style={{flexDirection: 'row', alignItems: 'center'}}>
                         {/* Avatar condicional: Doctor si finalizó, Alerta si canceló */}
                        <Avatar.Icon 
                            size={40} 
                            icon={isCancelada ? "alert-circle" : "doctor"} 
                            style={{backgroundColor: isCancelada ? 'rgba(207, 102, 121, 0.2)' : 'rgba(3, 218, 198, 0.2)'}} 
                            color={color}
                        />
                        <View style={{marginLeft: 10}}>
                            <Text style={styles.dateText}>{item.date} • {item.time}</Text>
                            <Text style={styles.doctorName}>Dr. {item.doctor || "No asignado"}</Text>
                        </View>
                    </View>
                    <IconButton icon={getStatusIcon(item.status)} iconColor={color} size={24} />
                </View>

                {/* Si la cita fue FINALIZADA, mostramos el diagnóstico destacado */}
                {!isCancelada && (
                    <View style={styles.diagnosisContainer}>
                        <Text style={styles.diagnosisLabel}>DIAGNÓSTICO / NOTAS:</Text>
                        <Text style={styles.diagnosisText}>
                            {item.diagnosis || item.notes || "El doctor no registró notas adicionales."}
                        </Text>
                    </View>
                )}

                {/* Si fue CANCELADA, solo mostramos el estado */}
                {isCancelada && (
                    <View style={styles.statusContainer}>
                        <Text style={{color: color, fontWeight: 'bold', letterSpacing: 1}}>CITA CANCELADA</Text>
                    </View>
                )}
              </Card>
            );
          }}
        />
      ) : (
        <View style={styles.emptyContainer}>
            <Avatar.Icon icon="file-document-outline" size={80} style={{backgroundColor: 'rgba(255,255,255,0.05)'}} color={AppTheme.colors.textSecondary} />
            <Text style={styles.noDataText}>Tu historial está vacío.</Text>
            <Text style={styles.subText}>Aquí aparecerán tus consultas finalizadas.</Text>
        </View>
      )}

      {/* BOTÓN VOLVER FLOTANTE */}
      <Animated.View style={{ transform: [{ scale: scaleValue }], alignItems: 'center', marginTop: 10 }}>
        <Pressable
          onPress={() => navigation.navigate("Home")}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          style={styles.backButton}
        >
          <Text style={styles.backButtonText}>VOLVER AL INICIO</Text>
        </Pressable>
      </Animated.View>

    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 50 },
  header: { flexDirection: "row", alignItems: "center", marginBottom: 20 },
  titulo: { fontSize: 24, fontWeight: "bold", color: "#FFFFFF", marginLeft: 10 },
  
  card: {
    backgroundColor: AppTheme.colors.card,
    borderRadius: 15,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
    overflow: 'hidden'
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    backgroundColor: 'rgba(0,0,0,0.2)' // Header ligeramente más oscuro
  },
  dateText: { color: AppTheme.colors.textSecondary, fontSize: 12, fontWeight: 'bold' },
  doctorName: { color: AppTheme.colors.textPrimary, fontSize: 16, fontWeight: 'bold' },
  
  diagnosisContainer: {
    padding: 15,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.05)'
  },
  diagnosisLabel: {
    color: AppTheme.colors.secondary, // Verde Neón
    fontSize: 10,
    fontWeight: 'bold',
    marginBottom: 5,
    letterSpacing: 1
  },
  diagnosisText: {
    color: '#DDD',
    fontSize: 14,
    lineHeight: 20,
    fontStyle: 'italic'
  },
  
  statusContainer: { padding: 15, alignItems: 'center' },
  
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  noDataText: { color: '#FFF', fontSize: 18, fontWeight: 'bold', marginTop: 20 },
  subText: { color: '#888', marginTop: 5 },

  backButton: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)'
  },
  backButtonText: { color: '#FFF', fontWeight: 'bold', fontSize: 12, letterSpacing: 1 }
});

export default HistoryView;