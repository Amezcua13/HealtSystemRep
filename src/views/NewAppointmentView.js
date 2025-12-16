import React, { useRef, useState } from "react";
import { View, StyleSheet, Pressable, Animated, ScrollView, Modal, FlatList, ActivityIndicator } from "react-native";
import { Text, IconButton, Card, Avatar } from "react-native-paper";
import { useNavigation } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import { Calendar, LocaleConfig } from "react-native-calendars";
import { useNewAppointmentViewModel } from "../viewmodels/NewAppointmentViewModel";
import { AppTheme } from "../theme/AppTheme";

// Configuración del calendario (Español)
LocaleConfig.locales['es'] = {
  monthNames: ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'],
  monthNamesShort: ['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'],
  dayNames: ['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'],
  dayNamesShort: ['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'],
  today: 'Hoy'
};
LocaleConfig.defaultLocale = 'es';

const NewAppointmentView = () => {
  const navigation = useNavigation();
  const scaleValue = useRef(new Animated.Value(1)).current;
  
  // Estados para controlar los Modals visuales
  const [showCalendar, setShowCalendar] = useState(false);
  const [showDoctorModal, setShowDoctorModal] = useState(false);

  const {
    date,
    time,
    doctor,
    doctorName,
    doctorsList,
    availableTimes,
    loading, // <-- Asumimos que el ViewModel tiene loading
    setDate: handleDateChange, // <-- RENOMBRADO para evitar conflicto
    setTime,
    setDoctor: handleDoctorChange, // <-- RENOMBRADO para evitar conflicto
    handleScheduleAppointment,
  } = useNewAppointmentViewModel();

  // Animaciones botón
  const handlePressIn = () => Animated.spring(scaleValue, { toValue: 0.95, useNativeDriver: true }).start();
  const handlePressOut = () => Animated.spring(scaleValue, { toValue: 1, useNativeDriver: true }).start();

  // Manejador de fecha (usa el handler del ViewModel)
  const onDayPress = (day) => {
    handleDateChange(day.dateString); // <--- CORRECCIÓN 1: Llama al handler del VM
    setShowCalendar(false);
  };

  // Manejador de selección de doctor (usa el handler del ViewModel)
  const onSelectDoctor = (item) => {
    handleDoctorChange(item); // <--- CORRECCIÓN 2: Llama al handler del VM, que espera el objeto {value, label}
    setShowDoctorModal(false);
  };

  return (
    <LinearGradient colors={AppTheme.colors.background} style={styles.container}>
      <ScrollView contentContainerStyle={{ paddingBottom: 30 }}>
        
        {/* HEADER */}
        <View style={styles.header}>
          <IconButton icon="arrow-left" iconColor="#FFF" size={28} onPress={() => navigation.goBack()} style={{ marginLeft: -10 }} />
          <Text style={styles.titulo}>Agendar Cita</Text>
        </View>

        <View style={styles.formCard}>
          <Text style={styles.sectionLabel}>CONFIGURACIÓN DE CITA</Text>

          {/* 1. SELECTOR DE DOCTOR */}
          <Text style={styles.label}>Especialista</Text>
          <Pressable onPress={() => setShowDoctorModal(true)} style={styles.selectorButton}>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
                <Avatar.Icon size={30} icon="doctor" style={{backgroundColor: 'transparent'}} color={doctor ? AppTheme.colors.secondary : '#666'} />
                <Text style={[styles.selectorText, !doctor && {color: '#888'}]}>
                    {doctorName || "Seleccionar Médico..."}
                </Text>
            </View>
            <IconButton icon="chevron-down" iconColor={AppTheme.colors.primary} size={20} />
          </Pressable>

          {/* 2. SELECTOR DE FECHA */}
          <Text style={styles.label}>Fecha</Text>
          <Pressable onPress={() => setShowCalendar(true)} style={styles.selectorButton}>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
                <IconButton icon="calendar" iconColor={date ? AppTheme.colors.secondary : '#666'} size={20} style={{margin:0, marginRight: 10}} />
                <Text style={[styles.selectorText, !date && {color: '#888'}]}>
                    {date || "Seleccionar Fecha"}
                </Text>
            </View>
          </Pressable>

          {/* CALENDARIO MODAL INLINE */}
          {showCalendar && (
            <Card style={styles.calendarCard}>
                <Calendar
                    onDayPress={onDayPress} // Llama al handler que actualiza el VM
                    markedDates={{
                        [date]: { selected: true, selectedColor: AppTheme.colors.secondary, selectedTextColor: '#000' }
                    }}
                    theme={{
                        backgroundColor: 'transparent',
                        calendarBackground: 'transparent',
                        textSectionTitleColor: AppTheme.colors.textSecondary,
                        selectedDayBackgroundColor: AppTheme.colors.secondary,
                        selectedDayTextColor: '#000',
                        todayTextColor: AppTheme.colors.primary,
                        dayTextColor: '#FFF',
                        textDisabledColor: '#444',
                        arrowColor: AppTheme.colors.primary,
                        monthTextColor: '#FFF',
                        textDayFontWeight: 'bold',
                        textMonthFontWeight: 'bold',
                    }}
                    minDate={new Date().toISOString().split('T')[0]}
                />
            </Card>
          )}

          {/* 3. GRILLA DE HORARIOS (CHIPS) */}
          {date && doctor ? (
            <>
                <Text style={styles.label}>Horarios Disponibles</Text>
                <View style={styles.timeGrid}>
                    {loading ? (
                        <ActivityIndicator size="small" color={AppTheme.colors.primary} style={{marginTop: 10}} />
                    ) : availableTimes.length > 0 ? (
                        availableTimes.map((t) => (
                            <Pressable
                                key={t}
                                onPress={() => setTime(t)}
                                style={[
                                    styles.timeChip,
                                    time === t && styles.timeChipSelected
                                ]}
                            >
                                <Text style={[
                                    styles.timeText,
                                    time === t && styles.timeTextSelected
                                ]}>{t}</Text>
                            </Pressable>
                        ))
                    ) : (
                        <Text style={styles.hintText}>No hay horarios disponibles para el Dr. {doctorName} en esta fecha.</Text>
                    )}
                </View>
            </>
          ) : (
            <Text style={styles.hintText}>* Selecciona doctor y fecha para ver horarios</Text>
          )}

          {/* BOTONES */}
          <View style={styles.actionsContainer}>
            <Pressable onPress={() => navigation.goBack()} style={styles.cancelButton}>
                <Text style={styles.cancelButtonText}>CANCELAR</Text>
            </Pressable>

            <Animated.View style={{ transform: [{ scale: scaleValue }] }}>
                <Pressable
                    onPress={handleScheduleAppointment}
                    onPressIn={handlePressIn}
                    onPressOut={handlePressOut}
                    style={[styles.saveButton, (!date || !time || !doctor || loading) && {opacity: 0.5}]}
                    disabled={!date || !time || !doctor || loading}
                >
                    <Text style={styles.saveButtonText}>{loading ? 'AGENDANDO...' : 'CONFIRMAR'}</Text>
                </Pressable>
            </Animated.View>
          </View>

        </View>
      </ScrollView>

      {/* MODAL DE SELECCIÓN DE DOCTOR */}
      <Modal
        visible={showDoctorModal}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowDoctorModal(false)}
      >
        <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
                <Text style={styles.modalTitle}>Elige un Especialista</Text>
                <FlatList 
                    data={doctorsList}
                    keyExtractor={item => item.value}
                    renderItem={({item}) => (
                        <Pressable 
                            style={styles.doctorItem}
                            onPress={() => onSelectDoctor(item)}
                        >
                            <Avatar.Icon size={40} icon="account" style={{backgroundColor: AppTheme.colors.primary}} />
                            <View style={{marginLeft: 15}}>
                                <Text style={styles.doctorItemName}>{item.label}</Text>
                                <Text style={styles.doctorItemSpecialty}>{item.specialty}</Text>
                            </View>
                            {doctor === item.value && (
                                <IconButton icon="check" iconColor={AppTheme.colors.secondary} />
                            )}
                        </Pressable>
                    )}
                />
                <Pressable onPress={() => setShowDoctorModal(false)} style={styles.closeModalButton}>
                    <Text style={{color: '#FFF', fontWeight: 'bold'}}>CERRAR</Text>
                </Pressable>
            </View>
        </View>
      </Modal>

    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 50 },
  header: { flexDirection: "row", alignItems: "center", marginBottom: 15 },
  titulo: { fontSize: 24, fontWeight: "bold", color: "#FFFFFF", marginLeft: 10 },
  
  formCard: {
    backgroundColor: AppTheme.colors.card,
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)'
  },
  sectionLabel: {
    color: AppTheme.colors.textSecondary,
    fontWeight: 'bold',
    marginBottom: 20,
    letterSpacing: 2,
    fontSize: 12,
    textAlign: 'center'
  },
  label: { 
    marginBottom: 8, 
    fontWeight: "bold", 
    color: AppTheme.colors.textSecondary,
    fontSize: 12,
    marginTop: 15
  },

  // BOTONES SELECTORES (Estilo Input)
  selectorButton: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      backgroundColor: AppTheme.colors.inputBackground,
      borderWidth: 1,
      borderColor: AppTheme.colors.border,
      borderRadius: 10,
      paddingHorizontal: 15,
      paddingVertical: 12,
  },
  selectorText: {
      color: '#FFF',
      fontSize: 16,
      marginLeft: 5
  },

  // CALENDARIO
  calendarCard: {
      marginTop: 10,
      backgroundColor: '#1E1E1E',
      borderWidth: 1,
      borderColor: AppTheme.colors.primary
  },

  // GRILLA DE HORARIOS
  timeGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 10,
      marginTop: 5
  },
  timeChip: {
      width: '22%',
      paddingVertical: 10,
      borderRadius: 8,
      borderWidth: 1,
      borderColor: '#444',
      alignItems: 'center',
      backgroundColor: 'rgba(255,255,255,0.05)'
  },
  timeChipSelected: {
      backgroundColor: AppTheme.colors.secondary, // Verde Neón
      borderColor: AppTheme.colors.secondary
  },
  timeText: {
      color: '#FFF',
      fontWeight: 'bold',
      fontSize: 12
  },
  timeTextSelected: {
      color: '#000'
  },
  hintText: {
      color: '#666',
      fontSize: 12,
      marginTop: 10,
      fontStyle: 'italic'
  },

  // ACTIONS
  actionsContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: 30
  },
  saveButton: {
    backgroundColor: AppTheme.colors.secondary,
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 30,
    elevation: 5,
  },
  saveButtonText: { color: "#000", fontWeight: "bold", fontSize: 14 },
  cancelButton: { padding: 10 },
  cancelButtonText: { color: AppTheme.colors.accent, fontWeight: "bold" },

  // MODAL STYLES
  modalOverlay: {
      flex: 1,
      backgroundColor: 'rgba(0,0,0,0.8)',
      justifyContent: 'flex-end'
  },
  modalContent: {
      backgroundColor: '#1E1E1E',
      borderTopLeftRadius: 20,
      borderTopRightRadius: 20,
      padding: 20,
      maxHeight: '60%',
      borderTopWidth: 1,
      borderColor: AppTheme.colors.primary
  },
  modalTitle: {
      color: '#FFF',
      fontSize: 18,
      fontWeight: 'bold',
      marginBottom: 20,
      textAlign: 'center'
  },
  doctorItem: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 15,
      borderBottomWidth: 1,
      borderBottomColor: '#333'
  },
  doctorItemName: {
      color: '#FFF',
      fontSize: 16,
      fontWeight: 'bold'
  },
  doctorItemSpecialty: {
      color: '#888',
      fontSize: 12
  },
  closeModalButton: {
      marginTop: 20,
      alignItems: 'center',
      padding: 15
  }
});

export default NewAppointmentView;