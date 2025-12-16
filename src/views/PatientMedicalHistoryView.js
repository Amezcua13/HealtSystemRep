import React from "react";
import { View, StyleSheet, ScrollView, FlatList, ActivityIndicator } from "react-native";
import { Text, IconButton, Card, Divider, Avatar } from "react-native-paper";
import { LinearGradient } from "expo-linear-gradient";
import { useNavigation } from "@react-navigation/native";
import { usePatientMedicalHistoryViewModel } from "../viewmodels/PatientMedicalHistoryViewModel";
import { AppTheme } from "../theme/AppTheme";

const PatientMedicalHistoryView = () => {
    const navigation = useNavigation();
    const { loading, patientData, history } = usePatientMedicalHistoryViewModel();

    const renderHistoryItem = ({ item }) => {
        const isFinalized = item.status === 'finalizada';
        const color = isFinalized ? AppTheme.colors.secondary : AppTheme.colors.accent;
        
        return (
            <Card style={styles.historyCard}>
                <View style={styles.cardHeader}>
                    <View style={styles.dateTime}>
                        <Text style={styles.dateText}>{item.date}</Text>
                        <Text style={styles.timeText}>({item.time})</Text>
                    </View>
                    <View style={[styles.statusBadge, {borderColor: color}]}>
                        <Text style={[styles.statusText, {color: color}]}>
                            {item.status.toUpperCase()}
                        </Text>
                    </View>
                </View>

                <Divider style={styles.divider} />

                <View style={styles.cardContent}>
                    {isFinalized ? (
                        <>
                            <Text style={styles.diagnosisLabel}>DIAGNÓSTICO:</Text>
                            <Text style={styles.diagnosisText}>
                                {item.diagnosis || "Diagnóstico no registrado."}
                            </Text>
                            <Text style={styles.notesText}>
                                **Indicaciones:** {item.notes || "No hay indicaciones adicionales."}
                            </Text>
                        </>
                    ) : (
                        <Text style={styles.pendingText}>Consulta pendiente o cancelada. Sin diagnóstico.</Text>
                    )}
                </View>
            </Card>
        );
    };

    return (
        <LinearGradient colors={AppTheme.colors.background} style={styles.container}>
            
            <View style={styles.header}>
                <IconButton 
                    icon="arrow-left" 
                    iconColor="#FFF" 
                    size={28} 
                    onPress={() => navigation.goBack()} 
                    style={{ marginLeft: -10 }}
                />
                <Text style={styles.titulo}>Historial de {patientData.name.split(' ')[0]}</Text>
            </View>

            {/* DETALLE DEL PACIENTE EN EL HEADER */}
            <View style={styles.patientInfoBox}>
                <Avatar.Text size={45} label={patientData.name.charAt(0)?.toUpperCase() || 'P'} color="#000" style={{backgroundColor: AppTheme.colors.primary}} />
                <View style={{marginLeft: 15, flex: 1}}>
                    <Text style={styles.nameHeader}>{patientData.name}</Text>
                    <Text style={styles.emailHeader}>{patientData.email}</Text>
                </View>
            </View>

            <Text style={styles.sectionTitle}>CONSULTAS ANTERIORES ({history.length})</Text>

            {loading ? (
                <View style={styles.center}>
                    <ActivityIndicator size="large" color={AppTheme.colors.secondary} />
                    <Text style={{color: '#888', marginTop: 10}}>Cargando historial...</Text>
                </View>
            ) : history.length > 0 ? (
                <FlatList
                    data={history}
                    keyExtractor={(item) => item.id}
                    renderItem={renderHistoryItem}
                    contentContainerStyle={{ paddingBottom: 20 }}
                />
            ) : (
                <View style={styles.center}>
                    <Text style={styles.emptyText}>El paciente no tiene consultas finalizadas.</Text>
                </View>
            )}

        </LinearGradient>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, paddingTop: 50 },
    header: { flexDirection: "row", alignItems: "center", marginBottom: 20 },
    titulo: { fontSize: 24, fontWeight: "bold", color: "#FFFFFF", marginLeft: 10 },
    center: { flex: 1, justifyContent: "center", alignItems: "center" },

    // Info Box
    patientInfoBox: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: AppTheme.colors.card,
        padding: 15,
        borderRadius: 15,
        marginBottom: 20,
        borderLeftWidth: 3,
        borderLeftColor: AppTheme.colors.primary
    },
    nameHeader: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
    emailHeader: { color: AppTheme.colors.textSecondary, fontSize: 12 },
    
    sectionTitle: { color: AppTheme.colors.textSecondary, fontSize: 12, fontWeight: 'bold', letterSpacing: 1, marginBottom: 10 },

    // Tarjeta de Historial
    historyCard: {
        backgroundColor: AppTheme.colors.inputBackground,
        borderRadius: 10,
        marginBottom: 15,
        borderWidth: 1,
        borderColor: '#333'
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 15,
    },
    dateTime: { flexDirection: 'row', alignItems: 'flex-end' },
    dateText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
    timeText: { color: AppTheme.colors.textSecondary, fontSize: 12, marginLeft: 5 },
    
    statusBadge: {
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 15,
        borderWidth: 1
    },
    statusText: { fontSize: 10, fontWeight: 'bold' },

    divider: { backgroundColor: '#444' },

    cardContent: { padding: 15 },
    diagnosisLabel: { color: AppTheme.colors.secondary, fontSize: 10, fontWeight: 'bold', letterSpacing: 1, marginBottom: 5 },
    diagnosisText: { color: '#DDD', fontSize: 14, marginBottom: 10 },
    notesText: { color: AppTheme.colors.textPrimary, fontSize: 14, fontStyle: 'italic' },
    pendingText: { color: AppTheme.colors.textSecondary, fontStyle: 'italic' },
    
    emptyText: { color: AppTheme.colors.textSecondary, fontSize: 16 }
});

export default PatientMedicalHistoryView;