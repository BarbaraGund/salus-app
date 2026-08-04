import React from "react";
import { View, Text, StyleSheet } from "react-native";
import colors from "../theme/colors";

/**
 * Gráfico de barras simples (não requer biblioteca externa de gráficos).
 * data [{ label: 'Seg', value: 0-100, color?: '#hex' }, ...]
 */
export default function BarChart({ data, height = 80 }) {
  return (
    <View>
      <View style={[styles.row, { height: height + 14, marginTop: 14 }]}>
        {data.map((item, idx) => (
          <View key={idx} style={styles.barWrapper}>
            <View
              style={[
                styles.bar,
                {
                  height: Math.max(8, (item.value / 100) * height),
                  backgroundColor: item.color || colors.accent,
                },
              ]}
            />
          </View>
        ))}
      </View>
      <View style={styles.labelsRow}>
        {data.map((item, idx) => (
          <Text key={idx} style={styles.label}>
            {item.label}
          </Text>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
  },
  barWrapper: {
    flex: 1,
    alignItems: "center",
    justifyContent: "flex-end",
  },
  bar: {
    width: 22,
    borderRadius: 8,
  },
  labelsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
  },
  label: {
    flex: 1,
    textAlign: "center",
    fontSize: 11,
    color: colors.textSecondary,
  },
});
