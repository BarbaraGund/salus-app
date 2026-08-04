import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { FontAwesome5 } from "@expo/vector-icons";
import HomeStack from "./HomeStack";
import MapScreen from "../screens/MapScreen";
import AlertsScreen from "../screens/AlertsScreen";
import ProfileStack from "./ProfileStack";
import colors from "../theme/colors";
import { useAuth } from "../context/AuthContext";

const Tab = createBottomTabNavigator();

const ICONS = {
  Início: "home",
  Mapa: "map-marked-alt",
  Alertas: "bell",
  Perfil: "user",
};

export default function MainTabs() {
  const { unreadAppointmentsCount } = useAuth();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarLabelStyle: { fontSize: 11, fontWeight: "600" },
        tabBarIcon: ({ color, size }) => (
          <FontAwesome5 name={ICONS[route.name]} size={size - 4} color={color} />
        ),
      })}
    >
      {/* Order requested by the client: Início, Mapa, Alertas, Perfil */}
      <Tab.Screen name="Início" component={HomeStack} />
      <Tab.Screen name="Mapa" component={MapScreen} />
      <Tab.Screen
        name="Alertas"
        component={AlertsScreen}
        options={{
          tabBarBadge: unreadAppointmentsCount > 0 ? unreadAppointmentsCount : undefined,
          tabBarBadgeStyle: { backgroundColor: colors.danger, fontSize: 10 },
        }}
      />
      <Tab.Screen name="Perfil" component={ProfileStack} />
    </Tab.Navigator>
  );
}
