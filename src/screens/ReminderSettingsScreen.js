import React from "react";
import { View, Text, StyleSheet, ScrollView, Switch } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useApp } from "../context/AppContext";
import { Card, Divider } from "../components/ui";
import { defaultReminderSettings } from "../storage/defaults";

function ToggleRow({ label, description, value, onValueChange, colors, disabled }) {
  return (
    <View style={[styles.row, disabled ? { opacity: 0.5 } : null]}>
      <View style={styles.rowText}>
        <Text style={[styles.rowLabel, { color: colors?.text ?? "#0F172A" }]}>{label}</Text>
        {description ? (
          <Text style={[styles.rowDesc, { color: colors?.muted ?? "#64748B" }]}>{description}</Text>
        ) : null}
      </View>
      <Switch
        value={value}
        onValueChange={onValueChange}
        disabled={disabled}
        trackColor={{ true: colors?.ring ?? "#14B8A6", false: colors?.ringTrack ?? "#E2E8F0" }}
        thumbColor="#FFFFFF"
      />
    </View>
  );
}

export default function ReminderSettingsScreen() {
  const { theme, settings, setReminders } = useApp();
  const colors = theme?.colors ?? {};
  const reminders = settings?.reminders ?? defaultReminderSettings;
  const enabled = reminders?.enabled !== false;

  return (
    <SafeAreaView
      style={[styles.safe, { backgroundColor: colors?.background ?? "#FFFFFF" }]}
      edges={["left", "right", "bottom"]}
    >
      <ScrollView contentContainerStyle={styles.content}>
        <View
          style={[
            styles.note,
            { backgroundColor: colors?.panel ?? "#EFF6FF", borderColor: colors?.border ?? "#E2E8F0" },
          ]}
        >
          <Text style={[styles.noteText, { color: colors?.muted ?? "#64748B" }]}>
            These are in-app reminder cards only. They do not send phone notifications, do not run in
            the background, and do not require any notification permission.
          </Text>
        </View>

        <Card colors={colors} style={styles.card}>
          <ToggleRow
            label="Enable reminders"
            description="Show gentle reminder cards while the app is open."
            value={enabled}
            onValueChange={(v) => setReminders({ enabled: v })}
            colors={colors}
          />
          <Divider colors={colors} />
          <ToggleRow
            label="Morning reminder"
            description="If nothing is logged by late morning."
            value={reminders?.morningEnabled !== false}
            onValueChange={(v) => setReminders({ morningEnabled: v })}
            colors={colors}
            disabled={!enabled}
          />
          <Divider colors={colors} />
          <ToggleRow
            label="Afternoon reminder"
            description="If you are below half your goal in the afternoon."
            value={reminders?.afternoonEnabled !== false}
            onValueChange={(v) => setReminders({ afternoonEnabled: v })}
            colors={colors}
            disabled={!enabled}
          />
          <Divider colors={colors} />
          <ToggleRow
            label="Evening reminder"
            description="If your goal is not reached in the evening."
            value={reminders?.eveningEnabled !== false}
            onValueChange={(v) => setReminders({ eveningEnabled: v })}
            colors={colors}
            disabled={!enabled}
          />
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { padding: 20 },
  note: { borderRadius: 14, borderWidth: 1, padding: 14, marginBottom: 16 },
  noteText: { fontSize: 13, lineHeight: 19 },
  card: {},
  row: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingVertical: 14 },
  rowText: { flex: 1, paddingRight: 12 },
  rowLabel: { fontSize: 15, fontWeight: "700" },
  rowDesc: { fontSize: 13, marginTop: 2, lineHeight: 18 },
});
