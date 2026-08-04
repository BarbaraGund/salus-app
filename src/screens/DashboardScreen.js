import React, { useState, useCallback } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, RefreshControl } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import VitalCard from "../components/VitalCard";
import SectionTitle from "../components/SectionTitle";
import PrimaryButton from "../components/PrimaryButton";
import colors from "../theme/colors";
import { useAuth } from "../context/AuthContext";
import { VACCINATION } from "../services/mockData";
import { evaluateVitals } from "../services/chatBot";

export default function DashboardScreen({ navigation }) {
  const { user, vitals, updateVitals, unreadAppointmentsCount } = useAuth();
  const [refreshing, setRefreshing] = useState(false);
  const triage = evaluateVitals(vitals);
  const firstName = user?.name ? user.name.split(" ")[0] : "";

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    // Simulates re-syncing the latest reading from the Salus Band.
    setTimeout(() => {
      updateVitals({});
      setRefreshing(false);
    }, 900);
  }, [updateVitals]);

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <LinearGradient
        colors={[colors.primary, colors.primaryDark]}
        style={styles.header}
      >
        <View>
          <Text style={styles.greeting}>Olá,</Text>
          <Text style={styles.name}>{user?.name || firstName || "Usuário"}</Text>
        </View>
        <TouchableOpacity
          style={styles.bellButton}
          onPress={() => navigation.navigate("Alertas")}
        >
          <FontAwesome5 name="bell" size={16} color="#fff" />
          {unreadAppointmentsCount > 0 && (
            <View style={styles.bellBadge}>
              <Text style={styles.bellBadgeText}>{unreadAppointmentsCount}</Text>
            </View>
          )}
        </TouchableOpacity>
      </LinearGradient>

      <ScrollView
        contentContainerStyle={{ padding: 16, paddingBottom: 40 }}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[colors.primary]}
            tintColor={colors.primary}
          />
        }
      >
        <View
          style={[
            styles.statusBanner,
            {
              backgroundColor:
                triage.level === "green"
                  ? colors.successBg
                  : triage.level === "yellow"
                  ? colors.warningBg
                  : colors.dangerBg,
            },
          ]}
        >
          <View
            style={[
              styles.statusIcon,
              {
                backgroundColor:
                  triage.level === "green"
                    ? colors.accent
                    : triage.level === "yellow"
                    ? colors.warning
                    : colors.danger,
              },
            ]}
          >
            <FontAwesome5
              name={triage.level === "green" ? "check" : "exclamation"}
              size={16}
              color="#fff"
            />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.statusTitle}>{triage.title}</Text>
            <Text style={styles.statusMessage}>{triage.message}</Text>
          </View>
        </View>

        <SectionTitle>Sinais Vitais • Agora</SectionTitle>

        <VitalCard
          icon="thermometer-half"
          label="Temperatura"
          value={vitals.temperature.toFixed(1)}
          unit="°C"
          status={vitals.temperature >= 37.8 ? "Febril" : "Normal"}
          statusColor={vitals.temperature >= 37.8 ? colors.warning : colors.accent}
          percent={((vitals.temperature - 35) / (40 - 35)) * 100}
        />
        <VitalCard
          icon="lungs"
          label="Saturação O₂"
          value={vitals.spo2}
          unit="%"
          status={vitals.spo2 < 95 ? "Baixa" : "Excelente"}
          statusColor={vitals.spo2 < 95 ? colors.warning : colors.accent}
          percent={vitals.spo2}
        />

        <View style={styles.row2}>
          <View style={styles.half}>
            <VitalCard
              icon="heartbeat"
              label="Freq. Cardíaca"
              value={vitals.heartRate}
              unit="bpm"
              status={vitals.heartRate > 100 ? "Alta" : "Normal"}
              statusColor={vitals.heartRate > 100 ? colors.warning : colors.accent}
            />
          </View>
          <View style={styles.half}>
            <VitalCard
              icon="wind"
              label="Freq. Respiratória"
              value={vitals.respiratoryRate}
              unit="resp/min"
              status={vitals.respiratoryRate > 22 ? "Alta" : "Normal"}
              statusColor={vitals.respiratoryRate > 22 ? colors.warning : colors.accent}
            />
          </View>
        </View>

        <PrimaryButton
          title="Fazer Check-in Agora"
          onPress={() => navigation.navigate("Monitoring")}
        />

        <TouchableOpacity onPress={() => navigation.navigate("History")}>
          <Text style={styles.historyLink}>Ver histórico completo →</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.chatCard}
          onPress={() => navigation.navigate("Chat")}
          activeOpacity={0.85}
        >
          <View style={styles.chatIcon}>
            <FontAwesome5 name="comment-medical" size={16} color="#fff" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.chatCardTitle}>Assistente Salus</Text>
            <Text style={styles.chatCardSubtitle}>
              Tire dúvidas sobre saúde e sobre o app
            </Text>
          </View>
          <FontAwesome5 name="chevron-right" size={12} color={colors.textMuted} />
        </TouchableOpacity>

        <SectionTitle>Vacinação</SectionTitle>
        <View style={styles.card}>
          <View style={styles.vaccineHeader}>
            <Text style={styles.cardLabel}>Status</Text>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>✓ Em dia</Text>
            </View>
          </View>
          {VACCINATION.map((v, idx) => (
            <View key={idx} style={styles.vaccineRow}>
              <Text style={styles.vaccineDose}>{v.dose}</Text>
              <Text style={styles.vaccineDate}>✓ {v.date}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 55,
    paddingBottom: 20,
  },
  greeting: { color: "#e5f6ef", fontSize: 12 },
  name: { color: "#fff", fontSize: 20, fontWeight: "800", marginTop: 2 },
  bellButton: {
    backgroundColor: "rgba(255,255,255,0.2)",
    padding: 10,
    borderRadius: 10,
  },
  bellBadge: {
    position: "absolute",
    top: -2,
    right: -2,
    backgroundColor: colors.danger,
    borderRadius: 8,
    minWidth: 16,
    height: 16,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 3,
    borderWidth: 1.5,
    borderColor: colors.primaryDark,
  },
  bellBadgeText: { color: "#fff", fontSize: 9, fontWeight: "800" },
  statusBanner: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 12,
    padding: 14,
    marginBottom: 16,
  },
  statusIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  statusTitle: { fontSize: 13, fontWeight: "700", color: colors.textPrimary },
  statusMessage: { fontSize: 11, color: colors.textSecondary, marginTop: 2 },
  row2: { flexDirection: "row", gap: 12 },
  half: { flex: 1 },
  historyLink: {
    textAlign: "center",
    color: colors.primary,
    fontWeight: "700",
    fontSize: 13,
    marginTop: 14,
    marginBottom: 6,
  },
  chatCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 14,
    marginBottom: 16,
    gap: 12,
  },
  chatIcon: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  chatCardTitle: { fontSize: 13, fontWeight: "700", color: colors.textPrimary },
  chatCardSubtitle: { fontSize: 11, color: colors.textSecondary, marginTop: 2 },
  card: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 16,
  },
  vaccineHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  cardLabel: { fontSize: 13, fontWeight: "600", color: colors.textPrimary },
  badge: {
    backgroundColor: colors.successBg,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  badgeText: { color: colors.accent, fontSize: 11, fontWeight: "700" },
  vaccineRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  vaccineDose: { fontSize: 12, color: colors.textSecondary },
  vaccineDate: { fontSize: 11, color: colors.accent, fontWeight: "700" },
});
