import React from "react";
import { ActivityIndicator, View, StyleSheet } from "react-native";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { AppProvider, useApp } from "./src/context/AppContext";
import { buildNavigationTheme } from "./src/theme/themes";

import OnboardingScreen from "./src/screens/OnboardingScreen";
import HomeScreen from "./src/screens/HomeScreen";
import AddCustomScreen from "./src/screens/AddCustomScreen";
import DayDetailScreen from "./src/screens/DayDetailScreen";
import HistoryScreen from "./src/screens/HistoryScreen";
import StreakScreen from "./src/screens/StreakScreen";
import ReminderSettingsScreen from "./src/screens/ReminderSettingsScreen";
import ThemeSettingsScreen from "./src/screens/ThemeSettingsScreen";
import GoalSettingsScreen from "./src/screens/GoalSettingsScreen";
import SettingsScreen from "./src/screens/SettingsScreen";

const Stack = createNativeStackNavigator();

function RootNavigator() {
  const { ready, theme, settings } = useApp();
  const colors = theme?.colors ?? {};
  const navTheme = buildNavigationTheme(theme);

  if (!ready) {
    return (
      <View style={[styles.loading, { backgroundColor: colors?.background ?? "#FFFFFF" }]}>
        <ActivityIndicator size="large" color={colors?.accent ?? "#0EA5E9"} />
      </View>
    );
  }

  const onboardingCompleted = settings?.onboardingCompleted === true;

  return (
    <NavigationContainer theme={navTheme}>
      <StatusBar style={theme?.mode === "dark" ? "light" : "dark"} />
      <Stack.Navigator
        initialRouteName={onboardingCompleted ? "Home" : "Onboarding"}
        screenOptions={{
          headerStyle: { backgroundColor: colors?.background ?? "#FFFFFF" },
          headerTintColor: colors?.text ?? "#0F172A",
          headerTitleStyle: { color: colors?.text ?? "#0F172A" },
          contentStyle: { backgroundColor: colors?.background ?? "#FFFFFF" },
        }}
      >
        <Stack.Screen
          name="Onboarding"
          component={OnboardingScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="AddCustom"
          component={AddCustomScreen}
          options={{ title: "Add Custom Amount" }}
        />
        <Stack.Screen
          name="DayDetail"
          component={DayDetailScreen}
          options={{ title: "Day Detail" }}
        />
        <Stack.Screen name="History" component={HistoryScreen} options={{ title: "History" }} />
        <Stack.Screen name="Streak" component={StreakScreen} options={{ title: "Streak" }} />
        <Stack.Screen
          name="ReminderSettings"
          component={ReminderSettingsScreen}
          options={{ title: "Reminders" }}
        />
        <Stack.Screen
          name="ThemeSettings"
          component={ThemeSettingsScreen}
          options={{ title: "Theme" }}
        />
        <Stack.Screen
          name="GoalSettings"
          component={GoalSettingsScreen}
          options={{ title: "Daily Goal" }}
        />
        <Stack.Screen name="Settings" component={SettingsScreen} options={{ title: "Settings" }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <AppProvider>
        <RootNavigator />
      </AppProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
