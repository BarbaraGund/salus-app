import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView, Switch, TouchableOpacity, Alert } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";
import SectionTitle from "../components/SectionTitle";
import PrimaryButton from "../components/PrimaryButton";
import colors from "../theme/colors";
import { useAuth } from "../context/AuthContext";

export default function SettingsScreen() {
  const { logout } = useAuth();
  const [notifications, setNotifications] = useState(true);
  const [alertsSound, setAlertsSound] = useState(true);
  const [biometric, setBiometric] = useState(false);
  const [shareLocation, setShareLocation] = useState(true);

  const handleLogout = () => {
    Alert.alert("Sair da conta", "Tem certeza que deseja sair?", [
      { text: "Cancelar", style: "cancel" },
      { text: "Sair", style: "destructive", onPress: logout },
    ]);
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.background }} contentContainerStyle={{ padding: 20 }}>
      <Text style={styles.title}>Configurações</Text>

      <SectionTitle>Notificações</SectionTitle>
      <View style={styles.card}>
        <SettingRow
          icon="bell"
          label="Notificações Push"
          value={notifications}
          onChange={setNotifications}
        />
        <SettingRow
          icon="volume-up"
          label="Som de Alertas"
          value={alertsSound}
          onChange={setAlertsSound}
          last
        />
      </View>

      <SectionTitle>Segurança</SectionTitle>
      <View style={styles.card}>
        <SettingRow
          icon="fingerprint"
          label="Login por Biometria"
          value={biometric}
          onChange={setBiometric}
        />
        <SettingRow
          icon="map-marker-alt"
          label="Compartilhar Localização"
          value={shareLocation}
          onChange={setShareLocation}
          last
        />
      </View>

      <SectionTitle>Sobre</SectionTitle>
      <View style={styles.card}>
        <View style={styles.aboutRow}>
          <Text style={styles.aboutLabel}>Versão do App</Text>
          <Text style={styles.aboutValue}>1.0.0</Text>
        </View>
      </View>

      <PrimaryButton
        title="Sair da Conta"
        variant="info"
        onPress={handleLogout}
        style={{ marginTop: 20 }}
      />
    </ScrollView>
  );
}

function SettingRow({ icon, label, value, onChange, last }) {
  return (
    <View style={[styles.row, !last && styles.rowBorder]}>
      <View style={styles.rowLeft}>
        <FontAwesome5 name={icon} size={14} color={colors.primary} style={{ width: 20 }} />
        <Text style={styles.rowLabel}>{label}</Text>
      </View>
      <Switch
        value={value}
        onValueChange={onChange}
        trackColor={{ false: colors.border, true: colors.primary }}
        thumbColor="#fff"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 22, fontWeight: "800", color: colors.textPrimary, marginBottom: 4 },
  card: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 6,
    marginBottom: 10,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
    paddingHorizontal: 10,
  },
  rowBorder: { borderBottomWidth: 1, borderBottomColor: colors.border },
  rowLeft: { flexDirection: "row", alignItems: "center" },
  rowLabel: { fontSize: 13, fontWeight: "600", color: colors.textPrimary, marginLeft: 6 },
  aboutRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 10,
    paddingHorizontal: 10,
  },
  aboutLabel: { fontSize: 13, color: colors.textSecondary },
  aboutValue: { fontSize: 13, fontWeight: "700", color: colors.textPrimary },
});
