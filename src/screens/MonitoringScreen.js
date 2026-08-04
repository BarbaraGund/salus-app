import React, { useState, useRef } from "react";
import { View, Text, StyleSheet, ScrollView, ActivityIndicator } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";
import PrimaryButton from "../components/PrimaryButton";
import VitalCard from "../components/VitalCard";
import colors from "../theme/colors";
import { useAuth } from "../context/AuthContext";
import { evaluateVitals } from "../services/chatBot";
import { NEARBY_HOSPITALS } from "../services/mockData";

// O Hermes (motor JavaScript padrão do React Native) nem sempre inclui
// todos os dados de internacionalização (ICU). Por isso,
// `Date.prototype.toLocaleDateString` com opções de localidade ou dia da
// semana pode gerar erros ou retornar textos incorretos em dispositivos.
// Para evitar esse problema, é utilizada uma conversão manual.
const WEEKDAY_LABELS = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sab"];

// Dois cenários fixos são utilizados para demonstração, permitindo que o
// check-in alterne de forma previsível entre um resultado saudável e outro
// preocupante. Isso é útil enquanto a pulseira inteligente ainda não existe.
// Uma pequena variação nos valores evita resultados idênticos entre os
// check-ins, sem ultrapassar os limites definidos pela função
// `evaluateVitals()`.
const GOOD_SCENARIO = { temperature: 36.7, spo2: 98, heartRate: 74, respiratoryRate: 16 };
const BAD_SCENARIO = { temperature: 38.9, spo2: 91, heartRate: 109, respiratoryRate: 25 };

function simulateBandReading(scenario) {
  const jitter = (v, range) => Math.round((v + (Math.random() - 0.5) * range) * 10) / 10;
  return {
    temperature: jitter(scenario.temperature, 0.2),
    spo2: Math.max(85, Math.min(100, Math.round(jitter(scenario.spo2, 1)))),
    heartRate: Math.max(50, Math.round(jitter(scenario.heartRate, 4))),
    respiratoryRate: Math.max(12, Math.round(jitter(scenario.respiratoryRate, 2))),
  };
}

// Seleciona o hospital mais próximo com o menor tempo de espera
// para recomendá-lo ao usuário.
function recommendHospital() {
  return [...NEARBY_HOSPITALS].sort((a, b) => a.waitMinutes - b.waitMinutes)[0];
}

export default function MonitoringScreen({ navigation }) {
  const { updateVitals, addCheckin, band } = useAuth();
  const [reading, setReading] = useState(false);
  const [result, setResult] = useState(null);
  const checkinCount = useRef(0);

  const startReading = () => {
    setReading(true);
    setResult(null);
    setTimeout(() => {
      const isBad = checkinCount.current % 2 === 1;
      checkinCount.current += 1;

      const fresh = simulateBandReading(isBad ? BAD_SCENARIO : GOOD_SCENARIO);
      updateVitals(fresh);
      const triage = evaluateVitals(fresh);
      const hospital = triage.level !== "green" ? recommendHospital() : null;
      setResult({ ...fresh, triage, hospital });
      addCheckin({
        label: WEEKDAY_LABELS[new Date().getDay()],
        value: triage.level === "green" ? 85 + Math.random() * 15 : 45 + Math.random() * 20,
      });
      setReading(false);
    }, 1800);
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.background }} contentContainerStyle={{ padding: 20 }}>
      <Text style={styles.title}>Monitoramento</Text>
      <Text style={styles.subtitle}>
        Sincronizando com sua Salus Band ({band.connected ? "conectada" : "desconectada"})
      </Text>

      <View style={styles.readerCard}>
        {reading ? (
          <>
            <ActivityIndicator size="large" color={colors.primary} />
            <Text style={styles.readerText}>Lendo sinais vitais...</Text>
          </>
        ) : (
          <>
            <FontAwesome5 name="heartbeat" size={36} color={colors.primary} />
            <Text style={styles.readerText}>
              {result ? "Leitura concluída" : "Pronto para iniciar a leitura"}
            </Text>
          </>
        )}
      </View>

      <PrimaryButton
        title={reading ? "Lendo..." : "Iniciar Leitura"}
        onPress={startReading}
        loading={reading}
        disabled={reading}
      />

      {result && (
        <View style={{ marginTop: 20 }}>
          <View
            style={[
              styles.resultBanner,
              {
                backgroundColor:
                  result.triage.level === "green"
                    ? colors.successBg
                    : result.triage.level === "yellow"
                    ? colors.warningBg
                    : colors.dangerBg,
              },
            ]}
          >
            <Text style={styles.resultTitle}>{result.triage.title}</Text>
            <Text style={styles.resultMessage}>{result.triage.message}</Text>
          </View>

          <VitalCard
            icon="thermometer-half"
            label="Temperatura"
            value={result.temperature.toFixed(1)}
            unit="°C"
          />
          <VitalCard icon="lungs" label="Saturação O₂" value={result.spo2} unit="%" />
          <VitalCard icon="heartbeat" label="Freq. Cardíaca" value={result.heartRate} unit="bpm" />
          <VitalCard
            icon="wind"
            label="Freq. Respiratória"
            value={result.respiratoryRate}
            unit="resp/min"
          />

          {result.hospital && (
            <View style={styles.hospitalCard}>
              <View style={styles.hospitalIcon}>
                <FontAwesome5 name="hospital" size={16} color="#fff" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.hospitalName}>{result.hospital.name}</Text>
                <Text style={styles.hospitalAddress}>{result.hospital.address}</Text>
                <View style={styles.hospitalStatsRow}>
                  <Text style={styles.hospitalStat}>
                    🛏️ {result.hospital.bedsAvailable} leitos vagos
                  </Text>
                  <Text style={styles.hospitalStat}>
                    ⏱️ ~{result.hospital.waitMinutes} min de espera
                  </Text>
                </View>
              </View>
            </View>
          )}

          {result.triage.action === "hospital" && (
            <PrimaryButton
              title="Ver Rota no Mapa"
              onPress={() => navigation.navigate("Mapa")}
              style={{ marginTop: 8 }}
            />
          )}
          {result.triage.action === "telemedicine" && (
            <PrimaryButton
              title="Falar com o Assistente"
              variant="info"
              onPress={() => navigation.navigate("Chat")}
              style={{ marginTop: 8 }}
            />
          )}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 22, fontWeight: "800", color: colors.textPrimary },
  subtitle: { fontSize: 13, color: colors.textSecondary, marginTop: 4, marginBottom: 20 },
  readerCard: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    paddingVertical: 40,
    alignItems: "center",
    marginBottom: 20,
  },
  readerText: { marginTop: 14, fontSize: 13, color: colors.textSecondary, fontWeight: "600" },
  resultBanner: { borderRadius: 12, padding: 14, marginBottom: 14 },
  resultTitle: { fontSize: 14, fontWeight: "700", color: colors.textPrimary },
  resultMessage: { fontSize: 12, color: colors.textSecondary, marginTop: 4 },
  hospitalCard: {
    flexDirection: "row",
    backgroundColor: colors.dangerBg,
    borderLeftWidth: 4,
    borderLeftColor: colors.danger,
    borderRadius: 10,
    padding: 12,
    marginTop: 4,
    marginBottom: 8,
    gap: 10,
  },
  hospitalIcon: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: colors.danger,
    alignItems: "center",
    justifyContent: "center",
  },
  hospitalName: { fontSize: 13, fontWeight: "700", color: "#7f1d1d" },
  hospitalAddress: { fontSize: 11, color: "#991b1b", marginTop: 2 },
  hospitalStatsRow: { flexDirection: "row", gap: 14, marginTop: 6 },
  hospitalStat: { fontSize: 11, fontWeight: "600", color: "#7f1d1d" },
});
