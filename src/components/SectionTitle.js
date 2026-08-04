import React from "react";
import { Text, StyleSheet } from "react-native";
import colors from "../theme/colors";
import typography from "../theme/typography";

export default function SectionTitle({ children, style }) {
  return (
    <Text style={[styles.title, style]}>{children}</Text>
  );
}

const styles = StyleSheet.create({
  title: {
    ...typography.sectionTitle,
    color: colors.textSecondary,
    marginTop: 8,
    marginBottom: 10,
  },
});
