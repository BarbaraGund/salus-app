import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Logo from "../components/Logo";
import TextField from "../components/TextField";
import PrimaryButton from "../components/PrimaryButton";
import colors from "../theme/colors";
import { useAuth } from "../context/AuthContext";

export default function LoginScreen({ navigation }) {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Ops", "Preencha email e senha para continuar.");
      return;
    }
    setLoading(true);
    try {
      await login(email.trim(), password);
      // navigation handled automatically by RootNavigator once `user` is set
    } catch (e) {
      Alert.alert("Não foi possível entrar", e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        style={{ flex: 1, backgroundColor: colors.white }}
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
      >
        <LinearGradient
          colors={[colors.primary, colors.primaryDark]}
          style={styles.header}
        >
          <Logo size={72} />
          <Text style={styles.tagline}>
            Monitoramento de saúde e prevenção em tempo real
          </Text>
        </LinearGradient>

        <View style={styles.form}>
          <TextField
            label="Email ou CPF"
            placeholder="seu@email.com"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <TextField
            label="Senha"
            placeholder="••••••••"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />

          <PrimaryButton title="Entrar" onPress={handleLogin} loading={loading} />

          <View style={styles.dividerRow}>
            <View style={styles.divider} />
            <Text style={styles.dividerText}>ou continue com</Text>
            <View style={styles.divider} />
          </View>

          <View style={styles.socialRow}>
            <TouchableOpacity
              style={styles.socialButton}
              onPress={() => Alert.alert("Google", "Em breve.")}
            >
              <Text style={styles.socialText}>Google</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.socialButton}
              onPress={() => Alert.alert("Facebook", "Em breve.")}
            >
              <Text style={styles.socialText}>Facebook</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.signupRow}
            onPress={() => navigation.navigate("Signup")}
          >
            <Text style={styles.signupText}>
              Não tem conta?{" "}
              <Text style={{ color: colors.primary, fontWeight: "700" }}>
                Cadastre-se
              </Text>
            </Text>
          </TouchableOpacity>

          <Text style={styles.footer}>
            Sua privacidade é protegida • LGPD Compliant
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  header: {
    minHeight: 260,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
    paddingVertical: 30,
  },
  tagline: {
    color: "#e5f6ef",
    fontSize: 13,
    marginTop: 14,
    textAlign: "center",
  },
  form: { padding: 24 },
  dividerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 20,
  },
  divider: { flex: 1, height: 1, backgroundColor: colors.border },
  dividerText: {
    marginHorizontal: 10,
    fontSize: 12,
    color: colors.textMuted,
  },
  socialRow: { flexDirection: "row", gap: 12 },
  socialButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: "center",
    backgroundColor: colors.background,
  },
  socialText: { fontWeight: "700", color: colors.textPrimary, fontSize: 13 },
  signupRow: { alignItems: "center", marginTop: 22 },
  signupText: { fontSize: 13, color: colors.textSecondary },
  footer: {
    textAlign: "center",
    fontSize: 11,
    color: colors.textMuted,
    marginTop: 30,
  },
});
