import React from "react";
import { View, StyleSheet, ScrollView, KeyboardAvoidingView, Platform } from "react-native";
import { Text, TextInput, Avatar, Button, Divider, IconButton } from "react-native-paper";
import { LinearGradient } from "expo-linear-gradient";
import { useNavigation } from "@react-navigation/native";
import { useAppointmentDetailsViewModel } from "../viewmodels/AppointmentDetailsViewModel";
import { AppTheme } from "../theme/AppTheme";

const AppointmentDetailsView = () => {
  const navigation = useNavigation();
  const {
    appointment,
    diagnosis,
    notes,
    loading,
    isFinalized,
    setDiagnosis,
    setNotes,
    handleFinishConsultation,
    handleCancelAppointment, // <-- IMPORTADO
  } = useAppointmentDetailsViewModel();

  if (!appointment) return null;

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
        <Text style={styles.titulo}>Consulta Médica</Text>
      </View>

      <KeyboardAvoidingView 
        behavior={Platform.OS === "ios" ? "padding" : "height"} 
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={{ paddingBottom: 30 }}>
            
            {/* TARJETA DEL PACIENTE */}
            <View style={styles.patientCard}>
                <View style={{flexDirection: 'row', alignItems: 'center'}}>
                    <Avatar.Icon size={50} icon="account" style={{backgroundColor: AppTheme.colors.primary}} />
                    <View style={{marginLeft: 15}}>
                        <Text style={styles.label}>PACIENTE</Text>
                        <Text style={styles.patientName}>{appointment.patient}</Text>
                    </View>
                </View>
                <Divider style={styles.divider} />
                <View style={styles.row}>
                    {/* Columna 1: FECHA */}
                    <View>
                        <Text style={styles.label}>FECHA</Text>
                        <Text style={styles.value}>{appointment.date}</Text>
                    </View>
                    
                    {/* Columna 2: HORA */}
                    <View> 
                        <Text style={styles.label}>HORA</Text>
                        <Text style={styles.value}>{appointment.time}</Text>
                    </View>

                    {/* Columna 3: ESTADO */}
                    <View>
                        <Text style={styles.label}>ESTADO</Text>
                        <Text style={{
                            color: isFinalized ? '#888' : AppTheme.colors.secondary, 
                            fontWeight: 'bold'
                        }}>
                            {appointment.status.toUpperCase()}
                        </Text>
                    </View>
                </View>
            </View>

            {/* ÁREA DE TRABAJO (INPUTS) */}
            <Text style={styles.sectionTitle}>DIAGNÓSTICO Y TRATAMIENTO</Text>
            
            <View style={styles.inputContainer}>
                <TextInput
                    label="Diagnóstico Médico"
                    value={diagnosis}
                    onChangeText={setDiagnosis}
                    mode="outlined"
                    multiline
                    numberOfLines={4}
                    disabled={isFinalized} // Bloqueado si ya terminó
                    textColor={AppTheme.colors.textPrimary}
                    style={styles.textArea}
                    theme={{ colors: { primary: AppTheme.colors.secondary, background: AppTheme.colors.inputBackground, onSurfaceVariant: '#888' }}}
                />

                <TextInput
                    label="Receta / Indicaciones"
                    value={notes}
                    onChangeText={setNotes}
                    mode="outlined"
                    multiline
                    numberOfLines={6}
                    disabled={isFinalized}
                    textColor={AppTheme.colors.textPrimary}
                    style={[styles.textArea, { marginTop: 15 }]}
                    theme={{ colors: { primary: AppTheme.colors.secondary, background: AppTheme.colors.inputBackground, onSurfaceVariant: '#888' }}}
                />
            </View>

            {/* BOTONES DE ACCIÓN */}
            {!isFinalized && (
                <View style={styles.actionButtons}>
                    <Button 
                        mode="outlined" 
                        textColor={AppTheme.colors.accent}
                        style={{borderColor: AppTheme.colors.accent, flex: 1, marginRight: 10}}
                        onPress={handleCancelAppointment} // <-- CONECTADO
                    >
                        CANCELAR
                    </Button>

                    <Button 
                        mode="contained" 
                        buttonColor={AppTheme.colors.secondary}
                        textColor="#000"
                        style={{flex: 1}}
                        loading={loading}
                        onPress={handleFinishConsultation} 
                    >
                        FINALIZAR Y GUARDAR
                    </Button>
                </View>
            )}

            {/* Banner si ya está finalizada */}
            {isFinalized && (
                <View style={styles.closedBanner}>
                    <IconButton icon="check-circle" iconColor={AppTheme.colors.secondary} />
                    <Text style={{color: '#FFF', fontWeight: 'bold'}}>CONSULTA FINALIZADA Y GUARDADA</Text>
                </View>
            )}

        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 50 },
  header: { flexDirection: "row", alignItems: "center", marginBottom: 20 },
  titulo: { fontSize: 24, fontWeight: "bold", color: "#FFFFFF", marginLeft: 10 },
  
  patientCard: {
      backgroundColor: AppTheme.colors.card,
      padding: 20,
      borderRadius: 15,
      borderWidth: 1,
      borderColor: 'rgba(255,255,255,0.1)',
      marginBottom: 25
  },
  patientName: { fontSize: 20, fontWeight: 'bold', color: '#FFF' },
  label: { fontSize: 10, color: '#888', fontWeight: 'bold', letterSpacing: 1 },
  divider: { backgroundColor: '#444', marginVertical: 15 },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  value: { color: '#FFF', fontSize: 14, fontWeight: '500' },

  sectionTitle: { color: AppTheme.colors.secondary, fontSize: 12, fontWeight: 'bold', marginBottom: 10, letterSpacing: 1 },
  
  inputContainer: { marginBottom: 30 },
  textArea: { backgroundColor: AppTheme.colors.inputBackground, fontSize: 16 },

  actionButtons: { flexDirection: 'row', justifyContent: 'space-between' },
  
  closedBanner: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'rgba(255,255,255,0.05)',
      borderRadius: 10,
      marginTop: 20,
      padding: 10,
      borderWidth: 1,
      borderColor: AppTheme.colors.secondary
  }
});

export default AppointmentDetailsView;