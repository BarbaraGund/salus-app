import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";
import SectionTitle from "../components/SectionTitle";
import PrimaryButton from "../components/PrimaryButton";
import colors from "../theme/colors";
import { useAuth } from "../context/AuthContext";
import {
  SPECIALTIES,
  DOCTORS,
  APPOINTMENT_LOCATIONS,
  APPOINTMENT_TIMES,
} from "../services/mockData";

function OptionPicker({ options, selected, onSelect, renderLabel }) {
  return (
    <View style={{ marginBottom: 22 }}>
      {options.map((option, idx) => {
        const isSelected = selected === option;
        return (
          <TouchableOpacity
            key={idx}
            style={[styles.optionCard, isSelected && styles.optionCardSelected]}
            onPress={() => onSelect(option)}
            activeOpacity={0.8}
          >
            <View style={[styles.radio, isSelected && styles.radioSelected]}>
              {isSelected && <View style={styles.radioDot} />}
            </View>
            <View style={{ flex: 1 }}>{renderLabel(option)}</View>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

export default function BookAppointmentScreen({ navigation }) {
  const { bookAppointment } = useAuth();
  const [specialty, setSpecialty] = useState(null);
  const [doctor, setDoctor] = useState(null);
  const [location, setLocation] = useState(null);
  const [time, setTime] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleConfirm = async () => {
    if (!specialty || !doctor || !location || !time) {
      Alert.alert("Ops", "Selecione uma opção em cada campo para agendar.");
      return;
    }
    setLoading(true);
    try {
      await bookAppointment({ specialty, doctor, location, time });
      Alert.alert(
        "Consulta agendada!",
        `${specialty} com ${doctor}\n${location.name} — ${time}`,
        [{ text: "OK", onPress: () => navigation.goBack() }]
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.background }} contentContainerStyle={{ padding: 20 }}>
      <Text style={styles.title}>Agendar Consulta</Text>
      <Text style={styles.subtitle}>
        Escolha uma opção em cada etapa para demonstração
      </Text>

      <SectionTitle>Especialidade</SectionTitle>
      <OptionPicker
        options={SPECIALTIES}
        selected={specialty}
        onSelect={setSpecialty}
        renderLabel={(opt) => <Text style={styles.optionText}>{opt}</Text>}
      />

      <SectionTitle>Médico(a)</SectionTitle>
      <OptionPicker
        options={DOCTORS}
        selected={doctor}
        onSelect={setDoctor}
        renderLabel={(opt) => <Text style={styles.optionText}>{opt}</Text>}
      />

      <SectionTitle>Local</SectionTitle>
      <OptionPicker
        options={APPOINTMENT_LOCATIONS}
        selected={location}
        onSelect={setLocation}
        renderLabel={(opt) => (
          <View>
            <Text style={styles.optionText}>
              {opt.name} <Text style={styles.optionTag}>({opt.type})</Text>
            </Text>
            <Text style={styles.optionSubtext}>{opt.address}</Text>
          </View>
        )}
      />

      <SectionTitle>Horário</SectionTitle>
      <OptionPicker
        options={APPOINTMENT_TIMES}
        selected={time}
        onSelect={setTime}
        renderLabel={(opt) => (
          <Text style={styles.optionText}>
            <FontAwesome5 name="clock" size={12} color={colors.primary} /> {opt}
          </Text>
        )}
      />

      <PrimaryButton
        title="Confirmar Agendamento"
        onPress={handleConfirm}
        loading={loading}
        style={{ marginTop: 6 }}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 22, fontWeight: "800", color: colors.textPrimary },
  subtitle: { fontSize: 13, color: colors.textSecondary, marginTop: 4, marginBottom: 8 },
  optionCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.white,
    borderWidth: 2,
    borderColor: colors.border,
    borderRadius: 10,
    padding: 12,
    marginTop: 8,
  },
  optionCardSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.successBg,
  },
  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: colors.border,
    marginRight: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  radioSelected: { borderColor: colors.primary },
  radioDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.primary },
  optionText: { fontSize: 13, fontWeight: "600", color: colors.textPrimary },
  optionTag: { fontSize: 11, fontWeight: "400", color: colors.textSecondary },
  optionSubtext: { fontSize: 11, color: colors.textSecondary, marginTop: 2 },
});
