import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import TextField from "../components/TextField";
import PrimaryButton from "../components/PrimaryButton";
import SectionTitle from "../components/SectionTitle";
import colors from "../theme/colors";
import { useAuth } from "../context/AuthContext";

export default function ProfileScreen({ navigation }) {
  const { user, updateProfile, logout, band, appointments, cancelAppointment } = useAuth();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    address: user?.address || "",
  });

  const initials = (user?.name || "U")
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const handleSave = async () => {
    await updateProfile(form);
    setEditing(false);
    Alert.alert("Perfil atualizado", "Suas informações foram salvas.");
  };

  const handleLogout = () => {
    Alert.alert("Sair da conta", "Tem certeza que deseja sair?", [
      { text: "Cancelar", style: "cancel" },
      { text: "Sair", style: "destructive", onPress: logout },
    ]);
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.background }}>
      <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.header}>
        <Text style={styles.headerTitle}>Meu Perfil</Text>
      </LinearGradient>

      <View style={styles.avatarSection}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{initials}</Text>
        </View>
        <Text style={styles.name}>{user?.name}</Text>
        <Text style={styles.city}>{user?.city}</Text>
      </View>

      <View style={{ padding: 20 }}>
        <View style={styles.sectionHeader}>
          <SectionTitle style={{ marginBottom: 0, marginTop: 0 }}>
            Informações Pessoais
          </SectionTitle>
          <TouchableOpacity onPress={() => setEditing(!editing)}>
            <Text style={styles.editLink}>{editing ? "Cancelar" : "Editar"}</Text>
          </TouchableOpacity>
        </View>

        {editing ? (
          <View style={styles.card}>
            <TextField label="Nome" value={form.name} onChangeText={(v) => setForm({ ...form, name: v })} />
            <TextField
              label="Email"
              value={form.email}
              onChangeText={(v) => setForm({ ...form, email: v })}
              keyboardType="email-address"
              autoCapitalize="none"
            />
            <TextField
              label="Telefone"
              value={form.phone}
              onChangeText={(v) => setForm({ ...form, phone: v })}
              keyboardType="phone-pad"
            />
            <TextField
              label="Endereço"
              value={form.address}
              onChangeText={(v) => setForm({ ...form, address: v })}
            />
            <PrimaryButton title="Salvar Alterações" onPress={handleSave} />
          </View>
        ) : (
          <View style={styles.card}>
            <InfoRow label="Email" value={user?.email} />
            <InfoRow label="Telefone" value={user?.phone} />
            <InfoRow label="CPF" value={user?.cpf} />
            <InfoRow label="Endereço" value={user?.address || "Não informado"} last />
          </View>
        )}

        <View style={styles.sectionHeader}>
          <SectionTitle style={{ marginBottom: 0, marginTop: 8 }}>
            Minhas Consultas
          </SectionTitle>
          <TouchableOpacity onPress={() => navigation.navigate("BookAppointment")}>
            <Text style={styles.editLink}>+ Agendar</Text>
          </TouchableOpacity>
        </View>

        {appointments.length === 0 ? (
          <View style={styles.card}>
            <Text style={{ fontSize: 12, color: colors.textSecondary }}>
              Nenhuma consulta agendada no momento.
            </Text>
          </View>
        ) : (
          appointments.map((appt) => (
            <View key={appt.id} style={styles.appointmentCard}>
              <View style={styles.appointmentIcon}>
                <FontAwesome5 name="calendar-check" size={14} color="#fff" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.appointmentTitle}>
                  {appt.specialty} com {appt.doctor}
                </Text>
                <Text style={styles.appointmentSubtitle}>
                  {appt.location.name} • {appt.time}
                </Text>
              </View>
              <TouchableOpacity
                onPress={() =>
                  Alert.alert("Cancelar consulta", "Deseja cancelar essa consulta?", [
                    { text: "Não", style: "cancel" },
                    { text: "Sim, cancelar", style: "destructive", onPress: () => cancelAppointment(appt.id) },
                  ])
                }
              >
                <FontAwesome5 name="times" size={14} color={colors.textMuted} />
              </TouchableOpacity>
            </View>
          ))
        )}

        <SectionTitle>Contatos de Emergência</SectionTitle>
        <View style={styles.card}>
          {(user?.emergencyContacts || []).map((c, idx) => (
            <View
              key={idx}
              style={[
                styles.contactRow,
                idx < user.emergencyContacts.length - 1 && styles.contactRowBorder,
              ]}
            >
              <View>
                <Text style={styles.contactName}>{c.name}</Text>
                <Text style={styles.contactPhone}>{c.phone}</Text>
              </View>
              <FontAwesome5 name="chevron-right" size={12} color={colors.textMuted} />
            </View>
          ))}
        </View>

        <SectionTitle>Status da Pulseira</SectionTitle>
        <View style={styles.bandCard}>
          <View style={styles.bandIcon}>
            <FontAwesome5 name="check" size={16} color="#fff" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.bandTitle}>Estado da pulseira: Ótimo</Text>
            <Text style={styles.bandSubtitle}>
              Bateria {band.battery}% • {band.connected ? "Conectada" : "Desconectada"} • Última
              sincronização: agora
            </Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.settingsLink}
          onPress={() => navigation.navigate("Settings")}
        >
          <FontAwesome5 name="cog" size={14} color={colors.textPrimary} />
          <Text style={styles.settingsLinkText}>Configurações</Text>
          <FontAwesome5 name="chevron-right" size={12} color={colors.textMuted} />
        </TouchableOpacity>

        <PrimaryButton
          title="Sair da Conta"
          variant="info"
          onPress={handleLogout}
          style={{ marginTop: 20 }}
        />
      </View>
    </ScrollView>
  );
}

function InfoRow({ label, value, last }) {
  return (
    <View style={[styles.infoRow, !last && styles.infoRowBorder]}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { paddingTop: 55, paddingBottom: 60, paddingHorizontal: 20 },
  headerTitle: { color: "#fff", fontSize: 20, fontWeight: "800" },
  avatarSection: { alignItems: "center", marginTop: -40 },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 4,
    borderColor: colors.white,
  },
  avatarText: { color: "#fff", fontSize: 26, fontWeight: "800" },
  name: { fontSize: 17, fontWeight: "800", color: colors.textPrimary, marginTop: 10 },
  city: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  editLink: { color: colors.primary, fontWeight: "700", fontSize: 13 },
  card: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
  },
  infoRow: { paddingVertical: 10 },
  infoRowBorder: { borderBottomWidth: 1, borderBottomColor: colors.border },
  infoLabel: { fontSize: 11, color: colors.textMuted, marginBottom: 2 },
  infoValue: { fontSize: 14, fontWeight: "700", color: colors.textPrimary },
  appointmentCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    padding: 12,
    marginBottom: 8,
    gap: 10,
  },
  appointmentIcon: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  appointmentTitle: { fontSize: 13, fontWeight: "700", color: colors.textPrimary },
  appointmentSubtitle: { fontSize: 11, color: colors.textSecondary, marginTop: 2 },
  contactRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
  },
  contactRowBorder: { borderBottomWidth: 1, borderBottomColor: colors.border },
  contactName: { fontSize: 13, fontWeight: "600", color: colors.textPrimary },
  contactPhone: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
  bandCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.successBg,
    borderLeftWidth: 4,
    borderLeftColor: colors.accent,
    borderRadius: 10,
    padding: 12,
    gap: 10,
  },
  bandIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.accent,
    alignItems: "center",
    justifyContent: "center",
  },
  bandTitle: { fontSize: 13, fontWeight: "700", color: colors.successText },
  bandSubtitle: { fontSize: 11, color: colors.successText, marginTop: 2 },
  settingsLink: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    padding: 14,
    marginTop: 16,
  },
  settingsLinkText: { flex: 1, fontSize: 13, fontWeight: "600", color: colors.textPrimary },
});
