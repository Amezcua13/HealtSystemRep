import React from "react";
import { View, StyleSheet, Pressable, Image, ScrollView } from "react-native";
import { Text, TextInput, ActivityIndicator, IconButton, Avatar } from "react-native-paper";
import { LinearGradient } from "expo-linear-gradient";
import { useNavigation } from "@react-navigation/native";
import { useRegisterViewModel } from "../viewmodels/RegisterViewModel";
import { AppTheme } from "../theme/AppTheme"; 
import CustomAlert from "../components/CustomAlert"; 

const RegisterView = () => {
  const navigation = useNavigation();
  const {
    name, email, password, role, // <--- Traemos el rol
    loading, setName, setEmail, setPassword, setRole, // <--- Traemos el setter
    handleRegister, alertConfig, hideAlert
  } = useRegisterViewModel();

  return (
    <LinearGradient colors={AppTheme.colors.background} style={styles.container}>
      <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}>
        
        <View style={styles.header}>
            <IconButton icon="arrow-left" iconColor="#FFF" size={28} onPress={() => navigation.goBack()} style={{ position: 'absolute', left: 0, top: 0 }} />
            <View style={styles.logoContainer}>
                <Image source={{ uri: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png" }} style={styles.logo} />
                <Text style={styles.title}>HealtSystem</Text>
                <Text style={styles.subtitle}>CREAR NUEVA CUENTA</Text>
            </View>
        </View>

        <View style={styles.formContainer}>
            
            {/* --- SELECTOR DE ROL (NUEVO) --- */}
            <Text style={styles.roleLabel}>¿CÓMO DESEAS REGISTRARTE?</Text>
            <View style={styles.roleContainer}>
                
                {/* Opción Paciente */}
                <Pressable 
                    onPress={() => setRole("patient")} 
                    style={[
                        styles.roleButton, 
                        role === "patient" && styles.roleButtonActive
                    ]}
                >
                    <Avatar.Icon 
                        size={40} 
                        icon="account" 
                        color={role === "patient" ? "#000" : AppTheme.colors.textSecondary}
                        style={{backgroundColor: 'transparent'}} 
                    />
                    <Text style={[styles.roleText, role === "patient" && styles.roleTextActive]}>PACIENTE</Text>
                </Pressable>

                {/* Opción Doctor */}
                <Pressable 
                    onPress={() => setRole("doctor")} 
                    style={[
                        styles.roleButton, 
                        role === "doctor" && { backgroundColor: AppTheme.colors.primary, borderColor: AppTheme.colors.primary }
                    ]}
                >
                    <Avatar.Icon 
                        size={40} 
                        icon="doctor" 
                        color={role === "doctor" ? "#000" : AppTheme.colors.textSecondary}
                        style={{backgroundColor: 'transparent'}} 
                    />
                    <Text style={[styles.roleText, role === "doctor" && styles.roleTextActive]}>DOCTOR</Text>
                </Pressable>

            </View>
            {/* ------------------------------- */}

            <TextInput
                label="Nombre Completo"
                value={name}
                onChangeText={setName}
                mode="outlined"
                textColor={AppTheme.colors.textPrimary}
                style={styles.input}
                theme={{ colors: { primary: AppTheme.colors.primary, outline: AppTheme.colors.border, background: AppTheme.colors.inputBackground, onSurfaceVariant: AppTheme.colors.placeholder }}}
                left={<TextInput.Icon icon="account" color={AppTheme.colors.textSecondary} />}
            />

            <TextInput
                label="Correo Electrónico"
                value={email}
                onChangeText={setEmail}
                mode="outlined"
                keyboardType="email-address"
                autoCapitalize="none"
                textColor={AppTheme.colors.textPrimary}
                style={styles.input}
                theme={{ colors: { primary: AppTheme.colors.primary, outline: AppTheme.colors.border, background: AppTheme.colors.inputBackground, onSurfaceVariant: AppTheme.colors.placeholder }}}
                left={<TextInput.Icon icon="email" color={AppTheme.colors.textSecondary} />}
            />

            <TextInput
                label="Contraseña"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                mode="outlined"
                textColor={AppTheme.colors.textPrimary}
                style={styles.input}
                theme={{ colors: { primary: AppTheme.colors.primary, outline: AppTheme.colors.border, background: AppTheme.colors.inputBackground, onSurfaceVariant: AppTheme.colors.placeholder }}}
                left={<TextInput.Icon icon="lock" color={AppTheme.colors.textSecondary} />}
            />

            {loading ? (
                <ActivityIndicator animating={true} color={AppTheme.colors.secondary} size="large" style={{ marginTop: 20 }} />
            ) : (
                <Pressable
                    onPress={handleRegister}
                    style={({ pressed }) => [
                        styles.registerButton,
                        { opacity: pressed ? 0.8 : 1, transform: [{ scale: pressed ? 0.98 : 1 }] }
                    ]}
                >
                    <Text style={styles.registerButtonText}>REGISTRARSE</Text>
                </Pressable>
            )}
        </View>

        <View style={styles.footer}>
            <Text style={{ color: AppTheme.colors.textSecondary }}>¿Ya tienes cuenta? </Text>
            <Pressable onPress={() => navigation.navigate("Login")}>
                <Text style={styles.loginLink}>Inicia Sesión</Text>
            </Pressable>
        </View>

        <CustomAlert 
            visible={alertConfig.visible}
            title={alertConfig.title}
            message={alertConfig.message}
            type={alertConfig.type}
            onClose={hideAlert}
        />

      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  header: { marginBottom: 20, marginTop: 10, alignItems: 'center' },
  logoContainer: { alignItems: "center", marginTop: 10 },
  logo: { width: 80, height: 80, marginBottom: 10 },
  title: { fontSize: 28, fontWeight: "bold", color: AppTheme.colors.textPrimary, letterSpacing: 1 },
  subtitle: { fontSize: 14, color: AppTheme.colors.textSecondary, marginTop: 5, letterSpacing: 2 },
  
  formContainer: { backgroundColor: AppTheme.colors.card, padding: 25, borderRadius: 20, borderWidth: 1, borderColor: "rgba(255,255,255,0.1)", elevation: 5 },
  
  // ESTILOS DEL SELECTOR DE ROL
  roleLabel: { color: AppTheme.colors.textSecondary, fontSize: 12, fontWeight: 'bold', marginBottom: 10, textAlign: 'center', letterSpacing: 1 },
  roleContainer: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  roleButton: {
      width: '48%',
      borderWidth: 1,
      borderColor: '#444',
      borderRadius: 15,
      padding: 10,
      alignItems: 'center',
      backgroundColor: 'rgba(255,255,255,0.05)'
  },
  roleButtonActive: {
      backgroundColor: AppTheme.colors.secondary, // Verde para Paciente
      borderColor: AppTheme.colors.secondary
  },
  roleText: { marginTop: 5, fontWeight: 'bold', fontSize: 12, color: AppTheme.colors.textSecondary },
  roleTextActive: { color: '#000' }, // Texto negro cuando está activo

  input: { marginBottom: 15, backgroundColor: AppTheme.colors.inputBackground },
  
  registerButton: { backgroundColor: AppTheme.colors.secondary, padding: 16, borderRadius: 30, alignItems: "center", marginTop: 15, elevation: 8 },
  registerButtonText: { color: "#000", fontWeight: "bold", fontSize: 16, letterSpacing: 1 },
  
  footer: { flexDirection: "row", justifyContent: "center", marginTop: 30, marginBottom: 20 },
  loginLink: { color: AppTheme.colors.primary, fontWeight: "bold" }
});

export default RegisterView;