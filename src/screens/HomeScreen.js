import React, { useCallback, useState } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useFocusEffect } from "@react-navigation/native";

import { useApp } from "../context/AppContext";
import ProgressRing from "../components/ProgressRing";
import QuickAddChips from "../components/QuickAddChips";
import ReminderCard from "../components/ReminderCard";
import { DEFAULT_QUICK_AMOUNTS } from "../storage/defaults";
import {
  totalForDate,
  progressFraction,
  progressPercent,
  remainingMl,
  lastEntryForDate,
  normalizeGoal,
} from "../utils/water";
import { computeCurrentStreak } from "../utils/streak";
import { getActiveReminder } from "../utils/reminders";
import { todayString, relativeDateLabel } from "../utils/date";

export default function HomeScreen({ navigation }) {
  const { theme, settings, entries, addEntry, undoLastForDate } = useApp();
  const colors = theme?.colors ?? {};

  const today = todayString();
  const goal = normalizeGoal(settings?.dailyGoalMl);
  const compact = settings?.compactMode === true;

  const total = totalForDate(entries, today);
  const fraction = progressFraction(total, goal);
  const percent = progressPercent(total, goal);
  const remaining = remainingMl(total, goal);
  const goalReached = total >= goal;
  const lastEntry = lastEntryForDate(entries, today);
  const currentStreak = computeCurrentStreak(entries, goal);

  // Reminder is recomputed each time the screen gains focus (app opens / returns).
  const [reminder, setReminder] = useState(null);
  useFocusEffect(
    useCallback(() => {
      setReminder(getActiveReminder(entries, goal, settings?.reminders));
      return () => {};
    }, [entries, goal, settings?.reminders])
  );

  const ringSize = compact ? 210 : 250;

  const centerPrimary = goalReached ? "Goal reached" : `${total} / ${goal} ml`;
  const centerSecondary = goalReached
    ? `${total} ml logged today`
    : total <= 0
    ? "No water added today"
    : `${remaining} ml left`;

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors?.background ?? "#FFFFFF" }]} edges={["top", "left", "right"]}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Compact header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Text style={[styles.appTitle, { color: colors?.text ?? "#0F172A" }]}>AquaRing</Text>
            <Text style={[styles.dateText, { color: colors?.muted ?? "#64748B" }]}>
              {relativeDateLabel(today)}
            </Text>
          </View>
          <TouchableOpacity
            onPress={() => navigation.navigate("Settings")}
            style={[styles.iconBtn, { borderColor: colors?.border ?? "#E2E8F0" }]}
            activeOpacity={0.7}
            accessibilityLabel="Open settings"
          >
            <Text style={[styles.iconText, { color: colors?.text ?? "#0F172A" }]}>⚙</Text>
          </TouchableOpacity>
        </View>

        <Text style={[styles.manualHint, { color: colors?.muted ?? "#64748B" }]}>
          Manual entry · Tap an amount to add water
        </Text>

        {/* The ring is the primary visual element */}
        <View style={styles.ringWrap}>
          <ProgressRing
            size={ringSize}
            strokeWidth={compact ? 16 : 20}
            fraction={fraction}
            colors={colors}
            percentLabel={`${percent}%`}
            centerPrimary={centerPrimary}
            centerSecondary={centerSecondary}
            goalReached={goalReached}
          />
        </View>

        {/* Quiet streak label (not a badge) */}
        <Text style={[styles.streak, { color: colors?.muted ?? "#64748B" }]}>
          {currentStreak > 0
            ? `Current streak: ${currentStreak} ${currentStreak === 1 ? "day" : "days"}`
            : "Reach today's goal to start a streak"}
        </Text>

        {reminder ? (
          <View style={styles.reminderWrap}>
            <ReminderCard text={reminder.text} colors={colors} />
          </View>
        ) : null}

        {/* Quick add chips near the ring */}
        <View style={styles.quickWrap}>
          <QuickAddChips
            amounts={DEFAULT_QUICK_AMOUNTS}
            colors={colors}
            onAdd={(amount) => addEntry(amount, "", today)}
          />
        </View>

        {/* Secondary actions */}
        <View style={styles.secondaryRow}>
          <TouchableOpacity
            style={[styles.smallAction, { borderColor: colors?.border ?? "#E2E8F0" }]}
            activeOpacity={0.7}
            onPress={() => navigation.navigate("AddCustom", { date: today })}
          >
            <Text style={[styles.smallActionText, { color: colors?.accent ?? "#0EA5E9" }]}>
              + Custom amount
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.smallAction,
              { borderColor: colors?.border ?? "#E2E8F0", opacity: lastEntry ? 1 : 0.45 },
            ]}
            activeOpacity={0.7}
            disabled={!lastEntry}
            onPress={() => undoLastForDate(today)}
          >
            <Text style={[styles.smallActionText, { color: colors?.text ?? "#0F172A" }]}>
              ↩ Undo last
            </Text>
          </TouchableOpacity>
        </View>

        {total <= 0 ? (
          <Text style={[styles.emptyHint, { color: colors?.muted ?? "#64748B" }]}>
            No water added today. Tap a quick amount to start.
          </Text>
        ) : null}

        {/* Secondary navigation kept visually quiet */}
        <View style={styles.navRow}>
          <NavLink label="History" colors={colors} onPress={() => navigation.navigate("History")} />
          <NavLink
            label="Today's detail"
            colors={colors}
            onPress={() => navigation.navigate("DayDetail", { date: today })}
          />
          <NavLink label="Streak" colors={colors} onPress={() => navigation.navigate("Streak")} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function NavLink({ label, onPress, colors }) {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
      <Text style={[styles.navLink, { color: colors?.accent ?? "#0EA5E9" }]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { paddingHorizontal: 20, paddingTop: 8, paddingBottom: 36, alignItems: "center" },
  header: {
    alignSelf: "stretch",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 2,
  },
  headerLeft: {},
  appTitle: { fontSize: 22, fontWeight: "800" },
  dateText: { fontSize: 13, marginTop: 2 },
  iconBtn: {
    width: 42,
    height: 42,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  iconText: { fontSize: 20 },
  manualHint: { alignSelf: "stretch", fontSize: 13, marginTop: 6, marginBottom: 6 },
  ringWrap: { marginTop: 12, marginBottom: 6 },
  streak: { fontSize: 14, fontWeight: "600", marginTop: 6 },
  reminderWrap: { alignSelf: "stretch", marginTop: 14 },
  quickWrap: { alignSelf: "stretch", marginTop: 18 },
  secondaryRow: { flexDirection: "row", gap: 12, marginTop: 16, alignSelf: "stretch" },
  smallAction: {
    flex: 1,
    borderRadius: 14,
    borderWidth: 1,
    paddingVertical: 12,
    alignItems: "center",
  },
  smallActionText: { fontSize: 14, fontWeight: "600" },
  emptyHint: { fontSize: 13, marginTop: 16, textAlign: "center" },
  navRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignSelf: "stretch",
    marginTop: 24,
    paddingHorizontal: 4,
  },
  navLink: { fontSize: 14, fontWeight: "600" },
});
