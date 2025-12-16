import React from 'react';
import { View, StyleSheet, Modal, Pressable } from 'react-native';
import { Text, IconButton } from 'react-native-paper';
import { AppTheme } from '../theme/AppTheme'; // Asegúrate de que la ruta sea correcta

const CustomAlert = ({ visible, title, message, onClose, type = "error" }) => {
  // Elegimos el color según el tipo de alerta (error = rojo, success = verde)
  const iconColor = type === "success" ? AppTheme.colors.secondary : AppTheme.colors.accent;
  const iconName = type === "success" ? "check-circle-outline" : "alert-circle-outline";

  return (
    <Modal
      transparent={true}
      animationType="fade"
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={[styles.alertBox, { borderColor: iconColor }]}>
          
          {/* Icono Grande Superior */}
          <View style={styles.iconContainer}>
            <IconButton icon={iconName} iconColor={iconColor} size={40} />
          </View>

          <Text style={styles.title}>{title}</Text>
          <Text style={styles.message}>{message}</Text>

          <Pressable 
            onPress={onClose}
            style={({pressed}) => [
                styles.button, 
                { backgroundColor: iconColor, opacity: pressed ? 0.8 : 1 }
            ]}
          >
            <Text style={styles.buttonText}>ENTENDIDO</Text>
          </Pressable>

        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)', // Fondo negro semitransparente
    justifyContent: 'center',
    alignItems: 'center',
  },
  alertBox: {
    width: '80%',
    backgroundColor: '#1E1E1E', // Fondo oscuro de la tarjeta
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
    borderWidth: 2, // Borde Neón
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
  },
  iconContainer: {
    marginBottom: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 10,
    textAlign: 'center',
  },
  message: {
    fontSize: 14,
    color: '#CCC',
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 20,
  },
  button: {
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 25,
    elevation: 5,
  },
  buttonText: {
    color: '#000', // Texto negro para contraste
    fontWeight: 'bold',
  },
});

export default CustomAlert;