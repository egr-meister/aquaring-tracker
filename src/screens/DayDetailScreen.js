import React from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useApp } from "../context/AppContext";
import { Card, PrimaryButton, SecondaryButton, Divider } from "../components/ui";
import {
  entriesForDate,
  sumMl,
  progressPercent,
  normalizeGoal,
  remainingMl,
} from "../utils/water";
import { relativeDateLabel, formatDateLabel, safeDateString, todayString } from "../utils/date";

export default function DayDetailScreen({ navigation, route }) {
  const { theme, settings, entries, deleteEntry, resetDay } = useApp();
  const colors = theme?.colors ?? {};

  const params = route?.params ?? {};
  const date = safeDateString(params?.date ?? todayString());

  const goal = normalizeGoal(settings?.dailyGoalMl);
  const dayEntries = entriesForDate(entries, date);
  const total = sumMl(dayEntries);
  const percent = progressPercent(total, goal);
  const remaining = remainingMl(total, goal);
  const goalReached = total >= goal;

  const confirmDelete = (entry) => {
    Alert.alert(
      "Delete entry?",
      `Remove ${Math.max(0, Number(entry?.amountMl ?? 0))} ml${entry?.label ? ` (${entry.label})` : ""}?`,
      [
        { text: "Cancel", style: "cancel" },
        { text: "Delete", style: "destructive", onPress: () => deleteEntry(entry?.id) },
      ]
    );
  };

  const confirmReset = () => {
    if (dayEntries.length === 0) {
      Alert.alert("Nothing to reset", "This day has no water entries.");
      return;
    }
    Alert.alert(
      "Reset this day?",
      "This will remove all water entries for the selected day.",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Reset day", style: "destructive", onPress: () => resetDay(date) },
      ]
    );
  };

  return (
    <SafeAreaView
      style={[styles.safe, { backgroundColor: colors?.background ?? "#FFFFFF" }]}
      edges={["left", "right", "bottom"]}
    >
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={[styles.date, { color: colors?.text ?? "#0F172A" }]}>
          {relativeDateLabel(date)}
        </Text>
        <Text style={[styles.subDate, { color: colors?.muted ?? "#64748B" }]}>
          {formatDateLabel(date)}
        </Text>

        <Card colors={colors} style={styles.summary}>
          <View style={styles.summaryRow}>
            <Summary colors={colors} value={`${total} ml`} label="Total" />
            <Summary colors={colors} value={`${percent}%`} label="Of goal" />
            <Summary
              colors={colors}
              value={goalReached ? "Reached" : `${remaining} ml`}
              label={goalReached ? "Goal" : "Left"}
            />
          </View>
          <View style={[styles.track, { backgroundColor: colors?.ringTrack ?? "#E2E8F0" }]}>
            <View
              style={[
                styles.fill,
                {
                  width: `${Math.min(100, percent)}%`,
                  backgroundColor: goalReached ? colors?.success ?? "#10B981" : colors?.ring ?? "#14B8A6",
                },
              ]}
            />
          </View>
          <Text style={[styles.goalText, { color: colors?.muted ?? "#64748B" }]}>
            Daily goal: {goal} ml
          </Text>
        </Card>

        <View style={styles.addRow}>
          <PrimaryButton
            label="Add water to this day"
            colors={colors}
            onPress={() => navigation.navigate("AddCustom", { date })}
            style={styles.flex}
          />
        </View>

        <Text style={[styles.sectionTitle, { color: colors?.text ?? "#0F172A" }]}>Entries</Text>

        {dayEntries.length === 0 ? (
          <Card colors={colors}>
            <Text style={[styles.empty, { color: colors?.muted ?? "#64748B" }]}>
              No water entries for this day.
            </Text>
          </Card>
        ) : (
          <Card colors={colors} style={styles.listCard}>
            {dayEntries.map((entry, index) => (
              <View key={entry?.id ?? String(index)}>
                {index > 0 ? <Divider colors={colors} /> : null}
                <View style={styles.entryRow}>
                  <View style={styles.entryLeft}>
                    <Text style={[styles.entryTime, { color: colors?.muted ?? "#64748B" }]}>
                      {entry?.time ?? "--:--"}
                    </Text>
                    <Text style={[styles.entryAmount, { color: colors?.text ?? "#0F172A" }]}>
                      {Math.max(0, Number(entry?.amountMl ?? 0))} ml
                    </Text>
                    {entry?.label ? (
                      <Text style={[styles.entryLabel, { color: colors?.muted ?? "#64748B" }]}>
                        {entry.label}
                      </Text>
                    ) : null}
                  </View>
                  <View style={styles.entryActions}>
                    <TouchableOpacity
                      onPress={() =>
                        navigation.navigate("AddCustom", {
                          entryId: entry?.id,
                          date,
                          initialAmount: Math.max(0, Number(entry?.amountMl ?? 0)),
                          initialLabel: entry?.label ?? "",
                        })
                      }
                      style={[styles.actionBtn, { borderColor: colors?.border ?? "#E2E8F0" }]}
                      activeOpacity={0.7}
                    >
                      <Text style={[styles.actionText, { color: colors?.accent ?? "#0EA5E9" }]}>
                        Edit
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() => confirmDelete(entry)}
                      style={[styles.actionBtn, { borderColor: colors?.border ?? "#E2E8F0" }]}
                      activeOpacity={0.7}
                    >
                      <Text style={[styles.actionText, { color: colors?.danger ?? "#EF4444" }]}>
                        Delete
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            ))}
          </Card>
        )}

        <SecondaryButton
          label="Reset this day"
          colors={colors}
          danger
          onPress={confirmReset}
          style={styles.resetBtn}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

function Summary({ value, label, colors }) {
  return (
    <View style={styles.summaryItem}>
      <Text style={[styles.summaryValue, { color: colors?.text ?? "#0F172A" }]}>{value}</Text>
      <Text style={[styles.summaryLabel, { color: colors?.muted ?? "#64748B" }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  flex: { flex: 1 },
  content: { padding: 20, paddingBottom: 36 },
  date: { fontSize: 22, fontWeight: "800" },
  subDate: { fontSize: 13, marginTop: 2, marginBottom: 16 },
  summary: {},
  summaryRow: { flexDirection: "row", justifyContent: "space-between" },
  summaryItem: { alignItems: "center", flex: 1 },
  summaryValue: { fontSize: 18, fontWeight: "800" },
  summaryLabel: { fontSize: 12, marginTop: 2 },
  track: { height: 10, borderRadius: 6, marginTop: 16, overflow: "hidden" },
  fill: { height: 10, borderRadius: 6 },
  goalText: { fontSize: 12, marginTop: 10, textAlign: "center" },
  addRow: { flexDirection: "row", marginTop: 16 },
  sectionTitle: { fontSize: 16, fontWeight: "700", marginTop: 24, marginBottom: 10 },
  empty: { fontSize: 14, textAlign: "center", paddingVertical: 8 },
  listCard: { paddingVertical: 4 },
  entryRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
  },
  entryLeft: { flexShrink: 1, paddingRight: 10 },
  entryTime: { fontSize: 12 },
  entryAmount: { fontSize: 17, fontWeight: "700", marginTop: 2 },
  entryLabel: { fontSize: 13, marginTop: 2 },
  entryActions: { flexDirection: "row", gap: 8 },
  actionBtn: { borderWidth: 1, borderRadius: 10, paddingVertical: 7, paddingHorizontal: 12 },
  actionText: { fontSize: 13, fontWeight: "600" },
  resetBtn: { marginTop: 22 },
});
