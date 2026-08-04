import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { FontAwesome5 } from "@expo/vector-icons";
import { TouchableOpacity } from "react-native";
import MainTabs from "./MainTabs";
import AuthStack from "./AuthStack";
import ChatScreen from "../screens/ChatScreen";
import SplashScreen from "../screens/SplashScreen";
import colors from "../theme/colors";
import { useAuth } from "../context/AuthContext";

const RootStack = createNativeStackNavigator();

export default function RootNavigator() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return <SplashScreen />;
  }

  return (
    <NavigationContainer>
      <RootStack.Navigator screenOptions={{ headerShown: false }}>
        {user ? (
          <>
            <RootStack.Screen name="Main" component={MainTabs} />
            <RootStack.Screen
              name="Chat"
              component={ChatScreen}
              options={({ navigation }) => ({
                headerShown: true,
                title: "Assistente Salus",
                presentation: "modal",
                headerStyle: { backgroundColor: colors.primaryDark },
                headerTintColor: "#fff",
                headerLeft: () => (
                  <TouchableOpacity onPress={() => navigation.goBack()} style={{ paddingRight: 14 }}>
                    <FontAwesome5 name="times" size={18} color="#fff" />
                  </TouchableOpacity>
                ),
              })}
            />
          </>
        ) : (
          <RootStack.Screen name="Auth" component={AuthStack} />
        )}
      </RootStack.Navigator>
    </NavigationContainer>
  );
}
