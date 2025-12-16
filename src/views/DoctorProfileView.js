import React from "react";
import { View, StyleSheet, Pressable, Image, Modal, TextInput as RNTextInput } from "react-native";
import { Text, List, Divider, IconButton, ActivityIndicator, Button } from "react-native-paper";
import { LinearGradient } from "expo-linear-gradient";
import { useNavigation } from "@react-navigation/native";
import { useDoctorProfileViewModel } from "../viewmodels/DoctorProfileViewModel"; // <--- Usamos el ViewModel
import { AppTheme } from "../theme/AppTheme";

const DoctorProfileView = () => {
  const navigation = useNavigation();
  const {
    profileData,
    modalVisible,
    setModalVisible,
    newName,
    setNewName,
    newSpecialty,
    setNewSpecialty,
    loading,
    handleLogout,
    handleUpdateProfile,
    handleChangePassword
  } = useDoctorProfileViewModel();

  return (
    <LinearGradient colors={AppTheme.colors.background} style={styles.container}>
      
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.titulo}>Mi Perfil</Text>
      </View>

      <View style={styles.content}>
        
        {/* TARJETA PROFESIONAL (ID CARD) */}
        <View style={styles.idCard}>
            <View style={styles.avatarContainer}>
                <Image 
                    source={{ uri: profileData.photoURL || "https://cdn-icons-png.flaticon.com/512/3774/3774299.png" }} 
                    style={styles.avatarImage} 
                />
                <View style={styles.onlineBadge} />
            </View>
            
            <View style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'center'}}>
                <Text style={styles.userName}>Dr. {profileData.name}</Text>
                <IconButton 
                    icon="pencil-circle" 
                    iconColor={AppTheme.colors.secondary} 
                    size={24} 
                    onPress={() => setModalVisible(true)}
                />
            </View>
            
            <Text style={styles.userEmail}>{profileData.email}</Text>
            
            <View style={styles.specialtyBadge}>
                <Text style={styles.specialtyText}>{profileData.specialty.toUpperCase()}</Text>
            </View>
        </View>

        {/* SECCIÓN DE AJUSTES */}
        <View style={styles.infoSection}>
            <Text style={styles.sectionTitle}>AJUSTES DE CUENTA</Text>
            
            {/* Opción Editar Perfil */}
            <Pressable style={styles.optionItem} onPress={() => setModalVisible(true)}>
                <View style={{flexDirection: 'row', alignItems: 'center'}}>
                    <IconButton icon="account-details" iconColor={AppTheme.colors.secondary} size={24} />
                    <View>
                        <Text style={styles.optionTitle}>Datos Profesionales</Text>
                        <Text style={styles.optionDesc}>Nombre y Especialidad</Text>
                    </View>
                </View>
                <IconButton icon="chevron-right" iconColor="#666" size={20} />
            </Pressable>
            
            <Divider style={styles.divider} />

            {/* Opción Cambiar Contraseña */}
            <Pressable style={styles.optionItem} onPress={handleChangePassword}>
                <View style={{flexDirection: 'row', alignItems: 'center'}}>
                    <IconButton icon="security" iconColor={AppTheme.colors.primary} size={24} />
                    <View>
                        <Text style={styles.optionTitle}>Seguridad</Text>
                        <Text style={styles.optionDesc}>Restablecer Contraseña (Vía Email)</Text>
                    </View>
                </View>
                <IconButton icon="chevron-right" iconColor="#666" size={20} />
            </Pressable>
        </View>

        {/* BOTÓN CERRAR SESIÓN */}
        <Pressable onPress={handleLogout} style={styles.logoutButton}>
            <Text style={styles.logoutText}>CERRAR SESIÓN</Text>
            <IconButton icon="logout" iconColor={AppTheme.colors.accent} size={20} />
        </Pressable>

      </View>

      {/* --- MODAL PARA EDITAR NOMBRE Y ESPECIALIDAD --- */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
                <Text style={styles.modalTitle}>Editar Perfil Profesional</Text>
                
                <Text style={styles.modalLabel}>Nombre Completo</Text>
                <RNTextInput 
                    style={styles.modalInput}
                    value={newName}
                    onChangeText={setNewName}
                    placeholder="Tu Nombre..."
                    placeholderTextColor="#888"
                />

                <Text style={styles.modalLabel}>Especialidad</Text>
                <RNTextInput 
                    style={styles.modalInput}
                    value={newSpecialty}
                    onChangeText={setNewSpecialty}
                    placeholder="Ej: Pediatría, Cardiología"
                    placeholderTextColor="#888"
                />

                <View style={styles.modalActions}>
                    <Button mode="text" textColor="#FFF" onPress={() => setModalVisible(false)}>
                        CANCELAR
                    </Button>
                    <Button 
                        mode="contained" 
                        buttonColor={AppTheme.colors.secondary} 
                        textColor="#000"
                        onPress={handleUpdateProfile}
                        loading={loading}
                        disabled={loading || !newName.trim() || !newSpecialty.trim()}
                    >
                        GUARDAR CAMBIOS
                    </Button>
                </View>
            </View>
        </View>
      </Modal>

    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 50 },
  header: { alignItems: "center", marginBottom: 20 },
  titulo: { fontSize: 24, fontWeight: "bold", color: "#FFFFFF" },
  content: { flex: 1, alignItems: 'center' },

  // ID CARD
  idCard: {
      width: '100%', backgroundColor: AppTheme.colors.card, borderRadius: 20, padding: 25,
      alignItems: 'center', borderWidth: 1, borderColor: AppTheme.colors.primary, marginBottom: 30
  },
  avatarContainer: { position: 'relative', marginBottom: 10 },
  avatarImage: { width: 90, height: 90, borderRadius: 45, borderWidth: 3, borderColor: AppTheme.colors.secondary },
  onlineBadge: {
      position: 'absolute', bottom: 5, right: 5, width: 18, height: 18, borderRadius: 9,
      backgroundColor: AppTheme.colors.secondary, borderWidth: 3, borderColor: '#1E1E1E'
  },
  userName: { fontSize: 20, fontWeight: 'bold', color: '#FFF' },
  userEmail: { fontSize: 13, color: AppTheme.colors.textSecondary, marginBottom: 15 },
  specialtyBadge: {
      backgroundColor: 'rgba(187, 134, 252, 0.1)',
      paddingHorizontal: 12, paddingVertical: 5, borderRadius: 10, borderWidth: 1, borderColor: AppTheme.colors.primary
  },
  specialtyText: { color: AppTheme.colors.primary, fontWeight: 'bold', fontSize: 12, letterSpacing: 1 },

  // MENU OPTIONS
  infoSection: { width: '100%', marginBottom: 30, backgroundColor: AppTheme.colors.card, borderRadius: 15, padding: 5 },
  sectionTitle: { color: '#666', fontSize: 12, fontWeight: 'bold', marginLeft: 15, marginTop: 15, marginBottom: 5 },
  optionItem: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 5, paddingHorizontal: 5 },
  optionTitle: { color: '#FFF', fontSize: 16, fontWeight: '500' },
  optionDesc: { color: '#888', fontSize: 12 },
  divider: { backgroundColor: 'rgba(255,255,255,0.05)' },

  // LOGOUT
  logoutButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: AppTheme.colors.accent, paddingVertical: 10, paddingHorizontal: 30, borderRadius: 30, backgroundColor: 'rgba(207, 102, 121, 0.1)' },
  logoutText: { color: AppTheme.colors.accent, fontWeight: 'bold', letterSpacing: 1 },

  // MODAL STYLES
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.8)', justifyContent: 'center', alignItems: 'center' },
  modalContent: { width: '85%', backgroundColor: '#1E1E1E', padding: 25, borderRadius: 20, borderWidth: 1, borderColor: AppTheme.colors.secondary },
  modalTitle: { color: '#FFF', fontSize: 20, fontWeight: 'bold', marginBottom: 20 },
  modalLabel: { color: AppTheme.colors.textSecondary, marginBottom: 5, fontWeight: 'bold' },
  modalInput: { backgroundColor: '#333', color: '#FFF', padding: 15, borderRadius: 10, fontSize: 16, marginBottom: 15 },
  modalActions: { flexDirection: 'row', justifyContent: 'flex-end', gap: 10 }
});

export default DoctorProfileView;