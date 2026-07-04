import React from "react";
import { View, Text, StyleSheet, ScrollView, Switch, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Constants from "expo-constants";

import { useApp } from "../context/AppContext";
import { Card, ListRow, Divider } from "../components/ui";
import { normalizeGoal } from "../utils/water";
import { todayString, relativeDateLabel } from "../utils/date";

export default function SettingsScreen({ navigation }) {
  const {
    theme,
    settings,
    setCompactMode,
    showOnboardingAgain,
    resetDay,
    deleteAllRecords,
    resetAllData,
  } = useApp();
  const colors = theme?.colors ?? {};

  const goal = normalizeGoal(settings?.dailyGoalMl);
  const today = todayString();
  const appVersion = Constants?.expoConfig?.version ?? "1.0.0";
  const themeLabel = (settings?.themeMode ?? "aqua").replace(/^\w/, (c) => c.toUpperCase());

  const confirmResetToday = () => {
    Alert.alert(
      "Reset this day?",
      "This will remove all water entries for today.",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Reset day", style: "destructive", onPress: () => resetDay(today) },
      ]
    );
  };

  const confirmDeleteRecords = () => {
    Alert.alert(
      "Delete all water records?",
      "This removes every water entry on all days. Settings, goal, reminders, and theme are kept.",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Delete records", style: "destructive", onPress: () => deleteAllRecords() },
      ]
    );
  };

  const confirmResetAll = () => {
    Alert.alert(
      "Reset all local data?",
      "This clears all water entries and returns every setting to its default. This cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Reset everything",
          style: "destructive",
          onPress: async () => {
            await resetAllData();
            navigation.reset({ index: 0, routes: [{ name: "Onboarding" }] });
          },
        },
      ]
    );
  };

  const confirmShowOnboarding = () => {
    showOnboardingAgain();
    navigation.reset({ index: 0, routes: [{ name: "Onboarding" }] });
  };

  return (
    <SafeAreaView
      style={[styles.safe, { backgroundColor: colors?.background ?? "#FFFFFF" }]}
      edges={["left", "right", "bottom"]}
    >
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={[styles.sectionLabel, { color: colors?.muted ?? "#64748B" }]}>Preferences</Text>
        <Card colors={colors} style={styles.card}>
          <ListRow
            label="Daily goal"
            value={`${goal} ml`}
            colors={colors}
            onPress={() => navigation.navigate("GoalSettings")}
          />
          <Divider colors={colors} />
          <ListRow
            label="Reminders"
            value={settings?.reminders?.enabled === false ? "Off" : "On"}
            colors={colors}
            onPress={() => navigation.navigate("ReminderSettings")}
          />
          <Divider colors={colors} />
          <ListRow
            label="Theme"
            value={themeLabel}
            colors={colors}
            onPress={() => navigation.navigate("ThemeSettings")}
          />
          <Divider colors={colors} />
          <View style={styles.row}>
            <View style={styles.rowText}>
              <Text style={[styles.rowLabel, { color: colors?.text ?? "#0F172A" }]}>Compact mode</Text>
              <Text style={[styles.rowDesc, { color: colors?.muted ?? "#64748B" }]}>
                Slightly smaller ring for small screens.
              </Text>
            </View>
            <Switch
              value={settings?.compactMode === true}
              onValueChange={(v) => setCompactMode(v)}
              trackColor={{ true: colors?.ring ?? "#14B8A6", false: colors?.ringTrack ?? "#E2E8F0" }}
              thumbColor="#FFFFFF"
            />
          </View>
        </Card>

        <Text style={[styles.sectionLabel, { color: colors?.muted ?? "#64748B" }]}>Data</Text>
        <Card colors={colors} style={styles.card}>
          <ListRow
            label={`Reset today (${relativeDateLabel(today)})`}
            colors={colors}
            danger
            onPress={confirmResetToday}
          />
          <Divider colors={colors} />
          <ListRow label="Delete all water records" colors={colors} danger onPress={confirmDeleteRecords} />
          <Divider colors={colors} />
          <ListRow label="Reset all local data" colors={colors} danger onPress={confirmResetAll} />
          <Divider colors={colors} />
          <ListRow label="Show onboarding again" colors={colors} onPress={confirmShowOnboarding} />
        </Card>

        <Text style={[styles.sectionLabel, { color: colors?.muted ?? "#64748B" }]}>About</Text>
        <Card colors={colors} style={styles.card}>
          <Text style={[styles.aboutTitle, { color: colors?.text ?? "#0F172A" }]}>AquaRing Tracker</Text>
          <Text style={[styles.aboutVersion, { color: colors?.muted ?? "#64748B" }]}>
            Version {appVersion}
          </Text>

          <Text style={[styles.aboutHeading, { color: colors?.text ?? "#0F172A" }]}>
            Manual tracking
          </Text>
          <Text style={[styles.aboutBody, { color: colors?.muted ?? "#64748B" }]}>
            AquaRing Tracker is a manual water tracker. It does not detect drinking automatically and
            does not connect to Health Connect, Google Fit, sensors, or wearable devices.
          </Text>

          <Text style={[styles.aboutHeading, { color: colors?.text ?? "#0F172A" }]}>Privacy</Text>
          <Text style={[styles.aboutBody, { color: colors?.muted ?? "#64748B" }]}>
            AquaRing Tracker stores water entries, goals, streaks, reminders, and theme settings only
            on this device. No account, no ads, no analytics, no internet connection, no sensors, no
            Google Fit, no Health Connect, and no notification permission.
          </Text>

          <Text style={[styles.aboutBody, { color: colors?.muted ?? "#64748B", marginTop: 10 }]}>
            This app is a simple wellness utility. It is not a medical app and does not provide medical
            advice.
          </Text>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { padding: 20, paddingBottom: 40 },
  sectionLabel: {
    fontSize: 12,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.6,
    marginTop: 18,
    marginBottom: 8,
    marginLeft: 4,
  },
  card: {},
  row: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingVertical: 14 },
  rowText: { flex: 1, paddingRight: 12 },
  rowLabel: { fontSize: 15, fontWeight: "600" },
  rowDesc: { fontSize: 13, marginTop: 2 },
  aboutTitle: { fontSize: 18, fontWeight: "800" },
  aboutVersion: { fontSize: 13, marginTop: 2, marginBottom: 8 },
  aboutHeading: { fontSize: 14, fontWeight: "700", marginTop: 12, marginBottom: 4 },
  aboutBody: { fontSize: 13, lineHeight: 19 },
});
