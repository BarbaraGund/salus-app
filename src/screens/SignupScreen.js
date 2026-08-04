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
import { FontAwesome5 } from "@expo/vector-icons";
import TextField from "../components/TextField";
import PrimaryButton from "../components/PrimaryButton";
import colors from "../theme/colors";
import { useAuth } from "../context/AuthContext";

export default function SignupScreen({ navigation }) {
  const { signup } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [cpf, setCpf] = useState("");
  const [city, setCity] = useState("Gravataí, RS");
  const [address, setAddress] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSignup = async () => {
    if (
      !name.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !cpf.trim() ||
      !city.trim() ||
      !address.trim() ||
      !password ||
      !confirmPassword
    ) {
      Alert.alert("Ops", "Preencha todos os campos para continuar.");
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert("Ops", "As senhas não coincidem.");
      return;
    }
    if (!acceptedTerms) {
      Alert.alert(
        "Termos de Serviço",
        "Você precisa aceitar os termos para continuar."
      );
      return;
    }
    setLoading(true);
    try {
      await signup({ name, email, phone, cpf, city, address, password });
      // navigation handled automatically by RootNavigator
    } catch (e) {
      Alert.alert("Não foi possível criar a conta", e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: colors.white }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView contentContainerStyle={{ padding: 24 }}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <FontAwesome5 name="arrow-left" size={16} color={colors.textPrimary} />
        </TouchableOpacity>

        <Text style={styles.title}>Criar Conta</Text>

        <TextField label="Nome completo *" value={name} onChangeText={setName} placeholder="Seu nome" />
        <TextField
          label="Email *"
          value={email}
          onChangeText={setEmail}
          placeholder="seu@email.com"
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <TextField
          label="Telefone *"
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
        />
        <TextField label="CPF *" value={cpf} onChangeText={setCpf} placeholder="000.000.000-00" keyboardType="numeric" />
        <TextField label="Cidade *" value={city} onChangeText={setCity} />
        <TextField label="Endereço *" value={address} onChangeText={setAddress} placeholder="Rua, número, bairro" />
        <TextField label="Senha *" value={password} onChangeText={setPassword} placeholder="••••••••" secureTextEntry />
        <TextField
          label="Confirmar senha *"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          placeholder="••••••••"
          secureTextEntry
        />

        <TouchableOpacity
          style={styles.termsRow}
          onPress={() => setAcceptedTerms(!acceptedTerms)}
        >
          <View style={[styles.checkbox, acceptedTerms && styles.checkboxChecked]}>
            {acceptedTerms && <FontAwesome5 name="check" size={10} color="#fff" />}
          </View>
          <Text style={styles.termsText}>
            Li e aceito os{" "}
            <Text style={{ color: colors.primary, fontWeight: "700" }}>
              Termos de Serviço
            </Text>{" "}
            e a{" "}
            <Text style={{ color: colors.primary, fontWeight: "700" }}>
              Política de Privacidade
            </Text>
          </Text>
        </TouchableOpacity>

        <PrimaryButton
          title="Criar Conta"
          onPress={handleSignup}
          loading={loading}
          style={{ marginTop: 10 }}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  backButton: { marginBottom: 20 },
  title: { fontSize: 26, fontWeight: "800", color: colors.textPrimary, marginBottom: 22 },
  termsRow: { flexDirection: "row", alignItems: "flex-start", marginBottom: 20 },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 5,
    borderWidth: 2,
    borderColor: colors.border,
    marginRight: 10,
    marginTop: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  checkboxChecked: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  termsText: { flex: 1, fontSize: 12, color: colors.textSecondary, lineHeight: 18 },
});
