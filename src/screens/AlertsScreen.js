import React, { useState, useCallback } from "react";
import { View, Text, StyleSheet, FlatList, RefreshControl } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { FontAwesome5 } from "@expo/vector-icons";
import AlertCard from "../components/AlertCard";
import SectionTitle from "../components/SectionTitle";
import colors from "../theme/colors";
import { ALERTS } from "../services/mockData";
import { useAuth } from "../context/AuthContext";

export default function AlertsScreen() {
  const [refreshing, setRefreshing] = useState(false);
  const { appointments, unreadAppointmentsCount, markAppointmentsRead } =
    useAuth();

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    // Simula a atualização dos alertas obtidos do servidor (backend).
    setTimeout(() => setRefreshing(false), 900);
  }, []);

  // Marca as notificações de consultas como lidas pouco tempo após o usuário
  // visualizar esta tela, simulando o comportamento de aplicativos reais
  // que removem o indicador de notificações após a visualização.
  useFocusEffect(
    useCallback(() => {
      if (unreadAppointmentsCount === 0) return;
      const timer = setTimeout(() => markAppointmentsRead(), 1500);
      return () => clearTimeout(timer);
    }, [unreadAppointmentsCount, markAppointmentsRead]),
  );

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Alertas</Text>
          <Text style={styles.headerSubtitle}>Informações da sua região</Text>
        </View>
        <View style={styles.bellWrapper}>
          <FontAwesome5 name="bell" size={18} color="#fff" />
          {unreadAppointmentsCount > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{unreadAppointmentsCount}</Text>
            </View>
          )}
        </View>
      </View>
      <FlatList
        data={ALERTS}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 20 }}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[colors.primary]}
            tintColor={colors.primary}
          />
        }
        ListHeaderComponent={
          <>
            {appointments.length > 0 && (
              <>
                <SectionTitle>Notificações</SectionTitle>
                {appointments.map((appt) => (
                  <View
                    key={appt.id}
                    style={[
                      styles.notificationCard,
                      !appt.read && styles.notificationCardUnread,
                    ]}
                  >
                    <View style={styles.notificationIconWrapper}>
                      <FontAwesome5
                        name="bell"
                        size={13}
                        color={appt.read ? colors.textMuted : colors.primary}
                      />
                      {!appt.read && <View style={styles.unreadDot} />}
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.notificationTitle}>
                        Consulta agendada: {appt.specialty}
                      </Text>
                      <Text style={styles.notificationSubtitle}>
                        {appt.doctor} • {appt.location.name} • {appt.time}
                      </Text>
                    </View>
                  </View>
                ))}
              </>
            )}
            <SectionTitle>Agora</SectionTitle>
          </>
        }
        renderItem={({ item }) => (
          <AlertCard
            level={item.level}
            title={item.title}
            description={item.description}
            meta={item.meta}
          />
        )}
        ListFooterComponent={
          <View style={styles.tipsCard}>
            <Text style={styles.tipsTitle}>Dicas de Prevenção</Text>
            <Text style={styles.tipsText}>• Lave as mãos com frequência</Text>
            <Text style={styles.tipsText}>
              • Use máscara em locais fechados e cheios
            </Text>
            <Text style={styles.tipsText}>• Mantenha a vacinação em dia</Text>
            <Text style={styles.tipsText}>
              • Monitore seus sinais vitais diariamente
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: colors.primaryDark,
    paddingTop: 55,
    paddingBottom: 16,
    paddingHorizontal: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  headerTitle: { color: "#fff", fontSize: 20, fontWeight: "800" },
  headerSubtitle: { color: "#d1fae5", fontSize: 12, marginTop: 2 },
  bellWrapper: { position: "relative", padding: 4 },
  badge: {
    position: "absolute",
    top: -2,
    right: -2,
    backgroundColor: colors.danger,
    borderRadius: 8,
    minWidth: 16,
    height: 16,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 3,
  },
  badgeText: { color: "#fff", fontSize: 10, fontWeight: "800" },
  notificationCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    padding: 12,
    marginBottom: 8,
    gap: 10,
  },
  notificationCardUnread: {
    backgroundColor: colors.successBg,
    borderColor: colors.accent,
  },
  notificationIconWrapper: { position: "relative" },
  unreadDot: {
    position: "absolute",
    top: -3,
    right: -5,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.danger,
  },
  notificationTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: colors.textPrimary,
  },
  notificationSubtitle: {
    fontSize: 11,
    color: colors.textSecondary,
    marginTop: 2,
  },
  tipsCard: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 16,
    marginTop: 8,
  },
  tipsTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: colors.textPrimary,
    marginBottom: 8,
  },
  tipsText: { fontSize: 12, color: colors.textSecondary, marginBottom: 5 },
});
