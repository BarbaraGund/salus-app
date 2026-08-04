import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import BarChart from "../components/BarChart";
import SectionTitle from "../components/SectionTitle";
import colors from "../theme/colors";
import { useAuth } from "../context/AuthContext";
import { MEDICAL_HISTORY } from "../services/mockData";

export default function HistoryScreen() {
  const { history } = useAuth();

  const chartData = history.map((h) => ({
    label: h.label,
    value: h.value,
    color: h.status === "atencao" ? colors.warning : colors.accent,
  }));

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.background }} contentContainerStyle={{ padding: 20 }}>
      <Text style={styles.title}>Histórico</Text>

      <SectionTitle>Últimos 7 dias</SectionTitle>
      <View style={styles.card}>
        {/* Enough spacing above the chart so bars never overlap the title */}
        <Text style={styles.chartTitle}>Histórico de Check-ins</Text>
        <BarChart data={chartData} height={70} />
      </View>

      <SectionTitle>Histórico Médico</SectionTitle>
      <View style={styles.card}>
        <Text style={styles.cardLabel}>Condições Pré-existentes</Text>
        {MEDICAL_HISTORY.conditions.length === 0 ? (
          <Text style={styles.itemText}>Nenhuma condição registrada</Text>
        ) : (
          MEDICAL_HISTORY.conditions.map((c, i) => (
            <Text key={i} style={styles.itemText}>• {c}</Text>
          ))
        )}
        <Text style={styles.itemText}>
          • {MEDICAL_HISTORY.allergies.length === 0 ? "Nenhuma alergia registrada" : MEDICAL_HISTORY.allergies.join(", ")}
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardLabel}>Últimas Consultas</Text>
        {MEDICAL_HISTORY.appointments.map((a, i) => (
          <View key={i} style={styles.apptRow}>
            <Text style={styles.itemText}>{a.title}</Text>
            <Text style={styles.apptDate}>{a.date}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 22, fontWeight: "800", color: colors.textPrimary, marginBottom: 4 },
  card: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 16,
    marginBottom: 14,
  },
  chartTitle: { fontSize: 13, fontWeight: "700", color: colors.textPrimary },
  cardLabel: { fontSize: 13, fontWeight: "700", color: colors.textPrimary, marginBottom: 10 },
  itemText: { fontSize: 12, color: colors.textSecondary, marginBottom: 6 },
  apptRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 8 },
  apptDate: { fontSize: 11, color: colors.textMuted },
});
