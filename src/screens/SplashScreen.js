import React, { useEffect, useRef } from "react";
import { View, Text, StyleSheet, ActivityIndicator, Animated } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Logo from "../components/Logo";
import colors from "../theme/colors";

export default function SplashScreen() {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(12)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();
  }, [opacity, translateY]);

  return (
    <LinearGradient
      colors={[colors.primary, colors.primaryDark]}
      style={styles.container}
    >
      <Animated.View style={{ opacity, transform: [{ translateY }], alignItems: "center" }}>
        <Logo size={90} />
        <Text style={styles.tagline}>
          Monitoramento de saúde e prevenção em tempo real
        </Text>
      </Animated.View>
      <ActivityIndicator color="#fff" style={{ marginTop: 30 }} />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 40,
  },
  tagline: {
    color: "#e5f6ef",
    fontSize: 13,
    marginTop: 14,
    textAlign: "center",
  },
});
