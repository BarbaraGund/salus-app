import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";
import PrimaryButton from "./PrimaryButton";
import colors from "../theme/colors";

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    // In production this is where you'd report to Sentry/Bugsnag/etc.
    console.warn("Salus crashed:", error, info);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      return (
        <View style={styles.container}>
          <FontAwesome5 name="heart-broken" size={40} color={colors.danger} />
          <Text style={styles.title}>Algo deu errado</Text>
          <Text style={styles.subtitle}>
            Encontramos um erro inesperado. Você pode tentar novamente.
          </Text>
          <PrimaryButton
            title="Tentar Novamente"
            onPress={this.handleReset}
            style={{ marginTop: 20, width: 220 }}
          />
        </View>
      );
    }
    return this.props.children;
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 30,
    backgroundColor: colors.background,
  },
  title: {
    fontSize: 18,
    fontWeight: "800",
    color: colors.textPrimary,
    marginTop: 16,
  },
  subtitle: {
    fontSize: 13,
    color: colors.textSecondary,
    textAlign: "center",
    marginTop: 8,
  },
});
