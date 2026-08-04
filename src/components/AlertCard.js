import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";
import colors from "../theme/colors";

const LEVELS = {
  red: {
    bg: colors.dangerBg,
    border: colors.danger,
    iconBg: "#fecaca",
    iconColor: colors.danger,
    icon: "biohazard",
  },
  yellow: {
    bg: colors.warningBg,
    border: colors.warning,
    iconBg: "#fde68a",
    iconColor: "#b45309",
    icon: "exclamation-triangle",
  },
  green: {
    bg: colors.successBg,
    border: colors.accent,
    iconBg: "#bbf7d0",
    iconColor: colors.successText,
    icon: "check-circle",
  },
};

export default function AlertCard({ level = "yellow", title, description, meta }) {
  const style = LEVELS[level] || LEVELS.yellow;
  return (
    <View
      style={[
        styles.card,
        { backgroundColor: style.bg, borderLeftColor: style.border },
      ]}
    >
      <View style={[styles.iconCircle, { backgroundColor: style.iconBg }]}>
        <FontAwesome5 name={style.icon} size={14} color={style.iconColor} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={[styles.title, { color: style.iconColor }]}>{title}</Text>
        {description ? <Text style={styles.desc}>{description}</Text> : null}
        {meta ? <Text style={styles.meta}>{meta}</Text> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    borderRadius: 12,
    borderLeftWidth: 4,
    padding: 14,
    marginBottom: 12,
    alignItems: "flex-start",
  },
  iconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  title: { fontSize: 13, fontWeight: "700", marginBottom: 2 },
  desc: { fontSize: 12, color: colors.textSecondary },
  meta: { fontSize: 11, color: colors.textMuted, marginTop: 4 },
});
