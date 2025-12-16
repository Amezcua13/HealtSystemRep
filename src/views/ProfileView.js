import React from "react";
import { View, StyleSheet, Pressable, Image, Modal, TextInput as RNTextInput } from "react-native";
import { Text, List, Divider, IconButton, ActivityIndicator, Button } from "react-native-paper";
import { LinearGradient } from "expo-linear-gradient";
import { useNavigation } from "@react-navigation/native";
import { useProfileViewModel } from "../viewmodels/ProfileViewModel"; // <--- Usamos el ViewModel
import { AppTheme } from "../theme/AppTheme";

const ProfileView = () => {
  const navigation = useNavigation();
  const {
    user,
    modalVisible,
    setModalVisible,
    newName,
    setNewName,
    loading,
    handleLogout,
    handleUpdateName,
    handleChangePassword
  } = useProfileViewModel();

  return (
    <LinearGradient colors={AppTheme.colors.background} style={styles.container}>
      
      {/* HEADER */}
      <View style={styles.header}>
        <IconButton icon="arrow-left" iconColor="#FFF" size={28} onPress={() => navigation.goBack()} style={{ marginLeft: -10 }} />
        <Text style={styles.titulo}>Mi Perfil</Text>
      </View>

      <View style={styles.content}>
        
        {/* TARJETA DE ID */}
        <View style={styles.idCard}>
            <View style={styles.avatarContainer}>
                <Image 
                    source={{ uri: user?.photoURL || "https://cdn-icons-png.flaticon.com/512/3135/3135715.png" }} 
                    style={styles.avatarImage} 
                />
                <View style={styles.onlineBadge} />
            </View>
            
            <View style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'center'}}>
                <Text style={styles.userName}>{user?.displayName || "Usuario"}</Text>
                <IconButton 
                    icon="pencil-circle" 
                    iconColor={AppTheme.colors.secondary} 
                    size={24} 
                    onPress={() => setModalVisible(true)}
                />
            </View>
            
            <Text style={styles.userEmail}>{user?.email}</Text>
            
            <View style={styles.roleBadge}>
                <Text style={styles.roleText}>PACIENTE VERIFICADO</Text>
            </View>
        </View>

        {/* SECCIÓN DE AJUSTES */}
        <View style={styles.infoSection}>
            <Text style={styles.sectionTitle}>SEGURIDAD Y CUENTA</Text>
            
            {/* Botón Cambiar Nombre (Alternativo al lápiz) */}
            <Pressable style={styles.optionItem} onPress={() => setModalVisible(true)}>
                <View style={{flexDirection: 'row', alignItems: 'center'}}>
                    <IconButton icon="account-edit" iconColor={AppTheme.colors.primary} size={24} />
                    <View>
                        <Text style={styles.optionTitle}>Editar Nombre</Text>
                        <Text style={styles.optionDesc}>Actualiza cómo te ven los doctores</Text>
                    </View>
                </View>
                <IconButton icon="chevron-right" iconColor="#666" size={20} />
            </Pressable>
            
            <Divider style={styles.divider} />

            {/* Botón Cambiar Contraseña */}
            <Pressable style={styles.optionItem} onPress={handleChangePassword}>
                <View style={{flexDirection: 'row', alignItems: 'center'}}>
                    <IconButton icon="lock-reset" iconColor={AppTheme.colors.secondary} size={24} />
                    <View>
                        <Text style={styles.optionTitle}>Contraseña</Text>
                        <Text style={styles.optionDesc}>Solicitar cambio de clave</Text>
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

      {/* --- MODAL PARA EDITAR NOMBRE --- */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
                <Text style={styles.modalTitle}>Actualizar Nombre</Text>
                <Text style={styles.modalDesc}>Escribe tu nombre completo para que aparezca en tus recetas y citas.</Text>
                
                <RNTextInput 
                    style={styles.modalInput}
                    value={newName}
                    onChangeText={setNewName}
                    placeholder="Tu Nombre..."
                    placeholderTextColor="#888"
                    autoFocus
                />

                <View style={styles.modalActions}>
                    <Button mode="text" textColor="#FFF" onPress={() => setModalVisible(false)}>
                        CANCELAR
                    </Button>
                    <Button 
                        mode="contained" 
                        buttonColor={AppTheme.colors.secondary} 
                        textColor="#000"
                        onPress={handleUpdateName}
                        loading={loading}
                        disabled={loading}
                    >
                        GUARDAR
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
  header: { flexDirection: "row", alignItems: "center", marginBottom: 20 },
  titulo: { fontSize: 24, fontWeight: "bold", color: "#FFFFFF", marginLeft: 10 },
  content: { flex: 1, alignItems: 'center' },

  // ID CARD
  idCard: {
      width: '100%',
      backgroundColor: AppTheme.colors.card,
      borderRadius: 20,
      padding: 20,
      alignItems: 'center',
      borderWidth: 1,
      borderColor: 'rgba(255,255,255,0.1)',
      marginBottom: 30
  },
  avatarContainer: { position: 'relative', marginBottom: 10 },
  avatarImage: { width: 90, height: 90, borderRadius: 45, borderWidth: 3, borderColor: AppTheme.colors.primary },
  onlineBadge: {
      position: 'absolute', bottom: 5, right: 5, width: 18, height: 18, borderRadius: 9,
      backgroundColor: AppTheme.colors.secondary, borderWidth: 3, borderColor: '#1E1E1E'
  },
  userName: { fontSize: 20, fontWeight: 'bold', color: '#FFF' },
  userEmail: { fontSize: 13, color: AppTheme.colors.textSecondary, marginBottom: 15 },
  roleBadge: {
      backgroundColor: 'rgba(255, 255, 255, 0.05)',
      paddingHorizontal: 12, paddingVertical: 4, borderRadius: 8, borderWidth: 1, borderColor: '#444'
  },
  roleText: { color: AppTheme.colors.textSecondary, fontWeight: 'bold', fontSize: 10, letterSpacing: 1 },

  // MENU OPTIONS
  infoSection: { width: '100%', marginBottom: 30, backgroundColor: AppTheme.colors.card, borderRadius: 15, padding: 5 },
  sectionTitle: { color: '#666', fontSize: 12, fontWeight: 'bold', marginLeft: 15, marginTop: 15, marginBottom: 5 },
  optionItem: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 5, paddingHorizontal: 5 },
  optionTitle: { color: '#FFF', fontSize: 16, fontWeight: '500' },
  optionDesc: { color: '#888', fontSize: 12 },
  divider: { backgroundColor: 'rgba(255,255,255,0.05)' },

  // LOGOUT
  logoutButton: {
      flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
      borderWidth: 1, borderColor: AppTheme.colors.accent,
      paddingVertical: 10, paddingHorizontal: 30, borderRadius: 30,
      backgroundColor: 'rgba(207, 102, 121, 0.1)'
  },
  logoutText: { color: AppTheme.colors.accent, fontWeight: 'bold', letterSpacing: 1 },

  // MODAL STYLES
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.8)', justifyContent: 'center', alignItems: 'center' },
  modalContent: { width: '85%', backgroundColor: '#1E1E1E', padding: 25, borderRadius: 20, borderWidth: 1, borderColor: AppTheme.colors.primary },
  modalTitle: { color: '#FFF', fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
  modalDesc: { color: '#CCC', fontSize: 14, marginBottom: 20 },
  modalInput: { backgroundColor: '#333', color: '#FFF', padding: 15, borderRadius: 10, fontSize: 16, marginBottom: 20 },
  modalActions: { flexDirection: 'row', justifyContent: 'flex-end', gap: 10 }
});

export default ProfileView;