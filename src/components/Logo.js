import React from "react";
import { View, Text, StyleSheet } from "react-native";
import Svg, { Path } from "react-native-svg";

/**
 * Componente responsável por renderizar o logotipo da aplicação Salus.
 * O logotipo é composto por um escudo com uma linha de batimentos cardíacos.
 * Defina `showText` como `true` para exibir também o texto "Salus." junto ao ícone.
 */
export default function Logo({
  size = 72,
  color = "#6ee7b7",
  showText = true,
  textColor = "#ffffff",
  direction = "column",
}) {
  return (
    <View
      style={[
        styles.container,
        { flexDirection: direction === "row" ? "row" : "column" },
      ]}
    >
      <Svg width={size} height={size} viewBox="0 0 72 72" fill="none">
        <Path
          d="M36 4L62 13V33C62 49 51 61 36 68C21 61 10 49 10 33V13L36 4Z"
          stroke={color}
          strokeWidth={3}
          strokeLinejoin="round"
          fill="rgba(110,231,183,0.08)"
        />
        <Path
          d="M15 38H24L28 28L34 48L38 34L41 38H57"
          stroke={color}
          strokeWidth={3.2}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </Svg>
      {showText && (
        <Text
          style={[
            styles.text,
            {
              color: textColor,
              marginTop: direction === "row" ? 0 : 10,
              marginLeft: direction === "row" ? 10 : 0,
            },
          ]}
        >
          Salus<Text style={{ color: "#6ee7b7" }}>.</Text>
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    fontSize: 30,
    fontWeight: "800",
    letterSpacing: 0.5,
  },
});
