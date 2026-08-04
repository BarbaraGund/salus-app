import React, { useMemo, useRef, useState } from "react";
import { View, StyleSheet, Text, ScrollView, TouchableOpacity } from "react-native";
import { WebView } from "react-native-webview";
import { FontAwesome5 } from "@expo/vector-icons";
import colors from "../theme/colors";
import { useAuth } from "../context/AuthContext";
import {
  CITY_CENTER,
  RISK_ZONES,
  PLACES,
  NEARBY_HOSPITALS,
  SAFE_ROUTES,
} from "../services/mockData";

const ZONE_COLORS = {
  red: "#dc2626",
  yellow: "#f59e0b",
  green: "#10b981",
};

const PLACE_ICONS = {
  hospital: "🏥",
  farmacia: "💊",
  ubs: "🩺",
};

function buildMapHtml({ center, zones, places, userLocation }) {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
  <style>
    html, body, #map { height: 100%; margin: 0; padding: 0; }
    .leaflet-popup-content { font-family: -apple-system, Roboto, sans-serif; font-size: 13px; }
  </style>
</head>
<body>
  <div id="map"></div>
  <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
  <script>
    const map = L.map('map', { zoomControl: false }).setView([${center.latitude}, ${center.longitude}], 14);

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '© OpenStreetMap contributors'
    }).addTo(map);

    L.control.zoom({ position: 'bottomright' }).addTo(map);

    const zones = ${JSON.stringify(zones)};
    zones.forEach(z => {
      L.circle([z.latitude, z.longitude], {
        radius: z.radiusMeters,
        color: z.color,
        fillColor: z.color,
        fillOpacity: 0.25,
        weight: 2
      }).addTo(map).bindPopup(z.label);
    });

    const places = ${JSON.stringify(places)};
    places.forEach(p => {
      const icon = L.divIcon({
        html: '<div style="font-size:22px; line-height:22px;">' + p.emoji + '</div>',
        className: '',
        iconSize: [26, 26],
      });
      L.marker([p.latitude, p.longitude], { icon }).addTo(map)
        .bindPopup('<b>' + p.name + '</b><br/>' + p.address + (p.beds ? '<br/>Leitos: ' + p.beds.available + '/' + p.beds.total : ''));
    });

    ${
      userLocation
        ? `L.marker([${userLocation.latitude}, ${userLocation.longitude}], {
        icon: L.divIcon({ html: '<div style="width:16px;height:16px;border-radius:50%;background:#3b82f6;border:3px solid white;box-shadow:0 0 4px rgba(0,0,0,0.4);"></div>', className: '' })
      }).addTo(map).bindPopup('Você está aqui');`
        : ""
    }
  </script>
</body>
</html>
  `;
}

export default function MapScreen() {
  const { user } = useAuth();
  const webviewRef = useRef(null);
  const [hospitalIndex, setHospitalIndex] = useState(null);
  const [routeIndex, setRouteIndex] = useState(null);

  const html = useMemo(() => {
    const zonesWithColor = RISK_ZONES.map((z) => ({
      ...z,
      color: ZONE_COLORS[z.level] || ZONE_COLORS.yellow,
    }));
    const placesWithEmoji = PLACES.map((p) => ({
      ...p,
      emoji: PLACE_ICONS[p.type] || "📍",
    }));
    return buildMapHtml({
      center: CITY_CENTER,
      zones: zonesWithColor,
      places: placesWithEmoji,
      userLocation: CITY_CENTER, // fallback to city center until real GPS is wired up
    });
  }, []);

  const showNextHospital = () => {
    setHospitalIndex((prev) => (prev === null ? 0 : (prev + 1) % NEARBY_HOSPITALS.length));
    setRouteIndex(null);
  };

  const showNextRoute = () => {
    setRouteIndex((prev) => (prev === null ? 0 : (prev + 1) % SAFE_ROUTES.length));
  };

  const hospital = hospitalIndex !== null ? NEARBY_HOSPITALS[hospitalIndex] : null;
  const route = routeIndex !== null ? SAFE_ROUTES[routeIndex] : null;
  const routeHospital = route ? NEARBY_HOSPITALS.find((h) => h.id === route.hospitalId) : null;

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{user?.city || CITY_CENTER.name}</Text>
        <Text style={styles.headerSubtitle}>Atualizado agora</Text>
      </View>

      <View style={styles.mapWrapper}>
        <WebView
          ref={webviewRef}
          originWhitelist={["*"]}
          source={{ html }}
          style={{ flex: 1 }}
        />
        <View style={styles.legend}>
          <LegendItem color={ZONE_COLORS.red} label="Área de risco" />
          <LegendItem color={ZONE_COLORS.yellow} label="Atenção" />
          <LegendItem color="#3b82f6" label="Você" />
        </View>
      </View>

      <ScrollView style={styles.actionsScroll} contentContainerStyle={{ padding: 16, paddingBottom: 30 }}>
        <View style={styles.actionRow}>
          <TouchableOpacity style={[styles.actionBtn, styles.actionBtnRed]} onPress={showNextHospital}>
            <FontAwesome5 name="hospital" size={14} color="#fff" />
            <Text style={styles.actionBtnText}>Hospitais Próximos</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.actionBtn, styles.actionBtnBlue]} onPress={showNextRoute}>
            <FontAwesome5 name="route" size={14} color="#fff" />
            <Text style={styles.actionBtnText}>Rota Segura</Text>
          </TouchableOpacity>
        </View>

        {hospital && (
          <View style={styles.resultCard}>
            <View style={styles.resultHeader}>
              <FontAwesome5 name="hospital-alt" size={14} color={colors.danger} />
              <Text style={styles.resultTitle}>{hospital.name}</Text>
            </View>
            <Text style={styles.resultAddress}>{hospital.address}</Text>
            <View style={styles.resultStatsRow}>
              <Stat label="Distância" value={`${hospital.distanceKm} km`} />
              <Stat
                label="Leitos vagos"
                value={`${hospital.bedsAvailable}/${hospital.bedsTotal}`}
                highlight={hospital.bedsAvailable <= 3}
              />
              <Stat label="Espera" value={`~${hospital.waitMinutes} min`} />
            </View>
            <Text style={styles.resultHint}>
              Toque em "Hospitais Próximos" de novo para ver outra opção.
            </Text>
          </View>
        )}

        {route && (
          <View style={styles.resultCard}>
            <View style={styles.resultHeader}>
              <FontAwesome5 name="shield-alt" size={14} color={colors.info} />
              <Text style={styles.resultTitle}>Rota Segura até {routeHospital?.name}</Text>
            </View>
            <Text style={styles.resultAddress}>{route.description}</Text>
            <View style={styles.resultStatsRow}>
              <Stat label="Distância" value={`${route.distanceKm} km`} />
              <Stat label="Tempo estimado" value={`${route.etaMinutes} min`} />
            </View>
            <Text style={styles.resultHint}>
              Toque em "Rota Segura" de novo para ver outra opção.
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

function Stat({ label, value, highlight }) {
  return (
    <View style={{ alignItems: "center" }}>
      <Text style={[styles.statValue, highlight && { color: colors.danger }]}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

function LegendItem({ color, label }) {
  return (
    <View style={styles.legendItem}>
      <View style={[styles.legendDot, { backgroundColor: color }]} />
      <Text style={styles.legendText}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: colors.primaryDark,
    paddingTop: 55,
    paddingBottom: 14,
    paddingHorizontal: 20,
  },
  headerTitle: { color: "#fff", fontSize: 17, fontWeight: "800" },
  headerSubtitle: { color: "#d1fae5", fontSize: 11, marginTop: 2 },
  mapWrapper: { height: 260, position: "relative" },
  actionsScroll: { flex: 1 },
  legend: {
    position: "absolute",
    top: 14,
    left: 16,
    backgroundColor: "rgba(255,255,255,0.95)",
    borderRadius: 10,
    padding: 10,
    gap: 6,
  },
  legendItem: { flexDirection: "row", alignItems: "center" },
  legendDot: { width: 10, height: 10, borderRadius: 5, marginRight: 6 },
  legendText: { fontSize: 11, color: colors.textPrimary },
  actionRow: { flexDirection: "row", gap: 12 },
  actionBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 13,
    borderRadius: 12,
  },
  actionBtnRed: { backgroundColor: colors.danger },
  actionBtnBlue: { backgroundColor: colors.info },
  actionBtnText: { color: "#fff", fontWeight: "700", fontSize: 12 },
  resultCard: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 14,
    marginTop: 14,
  },
  resultHeader: { flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 6 },
  resultTitle: { fontSize: 14, fontWeight: "700", color: colors.textPrimary, flex: 1 },
  resultAddress: { fontSize: 12, color: colors.textSecondary },
  resultStatsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  statValue: { fontSize: 15, fontWeight: "800", color: colors.textPrimary },
  statLabel: { fontSize: 10, color: colors.textMuted, marginTop: 2 },
  resultHint: { fontSize: 10, color: colors.textMuted, marginTop: 10, fontStyle: "italic" },
});
