import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";
import colors from "../theme/colors";

/**
 * Componente responsável por exibir um sinal vital do paciente.
 * Exemplos: Temperatura, SpO₂, Frequência Cardíaca, entre outros.
 * O valor de `percent` (0 a 100) controla o nível de preenchimento da barra de progresso.
 */
export default function VitalCard({
  icon,
  label,
  value,
  unit,
  status,
  statusColor = colors.accent,
  percent,
}) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.labelRow}>
          {icon ? (
            <FontAwesome5
              name={icon}
              size={13}
              color={colors.primary}
              style={{ marginRight: 6 }}
            />
          ) : null}
          <Text style={styles.label}>{label}</Text>
        </View>
        {status ? (
          <Text style={[styles.status, { color: statusColor }]}>{status}</Text>
        ) : null}
      </View>
      <View style={styles.valueRow}>
        <Text style={[styles.value, { color: statusColor }]}>{value}</Text>
        {unit ? <Text style={styles.unit}> {unit}</Text> : null}
      </View>
      {typeof percent === "number" && (
        <View style={styles.progressTrack}>
          <View
            style={[
              styles.progressFill,
              { width: `${Math.min(100, Math.max(0, percent))}%` },
            ]}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  labelRow: { flexDirection: "row", alignItems: "center" },
  label: { fontSize: 13, fontWeight: "600", color: colors.textPrimary },
  status: { fontSize: 11, fontWeight: "600" },
  valueRow: { flexDirection: "row", alignItems: "flex-end" },
  value: { fontSize: 24, fontWeight: "800" },
  unit: { fontSize: 12, color: colors.textSecondary, marginBottom: 3 },
  progressTrack: {
    height: 6,
    backgroundColor: colors.border,
    borderRadius: 3,
    marginTop: 10,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: colors.accent,
    borderRadius: 3,
  },
});
