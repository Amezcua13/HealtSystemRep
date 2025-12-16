import React from "react";
import { View, StyleSheet, Pressable, Image } from "react-native";
import { Text, TextInput, ActivityIndicator } from "react-native-paper";
import { LinearGradient } from "expo-linear-gradient";
import { useNavigation } from "@react-navigation/native";
import { useLoginViewModel } from "../viewmodels/LoginViewModel";
import { AppTheme } from "../theme/AppTheme";
import CustomAlert from "../components/CustomAlert"; 
const LoginView = () => {
  // Destructuramos todo lo que nos da el ViewModel
  const { 
    email, 
    password, 
    loading, 
    setEmail, 
    setPassword, 
    handleLogin,
    alertConfig, 
    hideAlert    
  } = useLoginViewModel();
  
  const navigation = useNavigation();

  return (
    <LinearGradient colors={AppTheme.colors.background} style={styles.container}>
      
      <View style={styles.logoContainer}>
        <Image
          source={{ uri: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png" }}
          style={styles.logo}
        />
        <Text style={styles.title}>HealtSystem</Text>
        <Text style={styles.subtitle}>Acceso Profesional</Text>
      </View>

      <View style={styles.formContainer}>
        <TextInput
          label="Correo Electrónico"
          value={email}
          onChangeText={setEmail}
          mode="outlined"
          textColor={AppTheme.colors.textPrimary}
          style={styles.input}
          theme={{
            colors: {
              primary: AppTheme.colors.primary,
              outline: AppTheme.colors.border,
              background: AppTheme.colors.inputBackground,
              onSurfaceVariant: AppTheme.colors.placeholder
            }
          }}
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
          theme={{
            colors: {
              primary: AppTheme.colors.primary,
              outline: AppTheme.colors.border,
              background: AppTheme.colors.inputBackground,
              onSurfaceVariant: AppTheme.colors.placeholder
            }
          }}
          left={<TextInput.Icon icon="lock" color={AppTheme.colors.textSecondary} />}
        />

        {loading ? (
          <ActivityIndicator animating={true} color={AppTheme.colors.primary} size="large" style={{ marginTop: 20 }} />
        ) : (
          <Pressable
            onPress={handleLogin}
            style={({ pressed }) => [
              styles.loginButton,
              { opacity: pressed ? 0.8 : 1, transform: [{ scale: pressed ? 0.98 : 1 }] }
            ]}
          >
            <Text style={styles.loginButtonText}>INICIAR SESIÓN</Text>
          </Pressable>
        )}

        <View style={styles.footer}>
            <Text style={{ color: AppTheme.colors.textSecondary }}>¿No tienes cuenta? </Text>
            <Pressable onPress={() => navigation.navigate("Register")}>
                <Text style={styles.registerLink}>Regístrate aquí</Text>
            </Pressable>
        </View>
      </View>

      {/* COMPONENTE DE ALERTA: Se muestra solo cuando alertConfig.visible es true */}
      <CustomAlert 
        visible={alertConfig.visible}
        title={alertConfig.title}
        message={alertConfig.message}
        type={alertConfig.type}
        onClose={hideAlert}
      />

    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: "center", 
    padding: 20 
  },
  logoContainer: { 
    alignItems: "center", 
    marginBottom: 40 
  },
  logo: { 
    width: 90, 
    height: 90, 
    marginBottom: 15 
  },
  title: { 
    fontSize: 32, 
    fontWeight: "bold", 
    color: AppTheme.colors.textPrimary,
    letterSpacing: 1
  },
  subtitle: { 
    fontSize: 16, 
    color: AppTheme.colors.textSecondary, 
    marginTop: 5,
    textTransform: 'uppercase',
    letterSpacing: 2
  },
  formContainer: {
    backgroundColor: AppTheme.colors.card,
    padding: 25,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)"
  },
  input: { 
    marginBottom: 15, 
    backgroundColor: AppTheme.colors.inputBackground 
  },
  loginButton: {
    backgroundColor: AppTheme.colors.primary,
    padding: 16,
    borderRadius: 30,
    alignItems: "center",
    marginTop: 15,
    elevation: 5,
    shadowColor: AppTheme.colors.primary,
    shadowOpacity: 0.4,
    shadowRadius: 10,
    shadowOffset: {width: 0, height: 4}
  },
  loginButtonText: { 
    color: "#000",
    fontWeight: "bold", 
    fontSize: 16,
    letterSpacing: 1
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 25
  },
  registerLink: {
    color: AppTheme.colors.secondary,
    fontWeight: "bold"
  }
});

export default LoginView;