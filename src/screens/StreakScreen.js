import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useApp } from "../context/AppContext";
import { Card } from "../components/ui";
import { computeStreak } from "../utils/streak";
import { normalizeGoal, totalForDate } from "../utils/water";
import { todayString } from "../utils/date";

export default function StreakScreen() {
  const { theme, settings, entries, appData } = useApp();
  const colors = theme?.colors ?? {};

  const goal = normalizeGoal(settings?.dailyGoalMl);
  const { current, best } = computeStreak(entries, goal, appData?.streak?.best);
  const todayTotal = totalForDate(entries, todayString());
  const todayReached = todayTotal >= goal;

  return (
    <SafeAreaView
      style={[styles.safe, { backgroundColor: colors?.background ?? "#FFFFFF" }]}
      edges={["left", "right", "bottom"]}
    >
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.statsRow}>
          <Card colors={colors} style={styles.statCard}>
            <Text style={[styles.statValue, { color: colors?.ring ?? "#14B8A6" }]}>{current}</Text>
            <Text style={[styles.statLabel, { color: colors?.muted ?? "#64748B" }]}>
              Current streak {current === 1 ? "(day)" : "(days)"}
            </Text>
          </Card>
          <Card colors={colors} style={styles.statCard}>
            <Text style={[styles.statValue, { color: colors?.accent ?? "#0EA5E9" }]}>{best}</Text>
            <Text style={[styles.statLabel, { color: colors?.muted ?? "#64748B" }]}>
              Best streak {best === 1 ? "(day)" : "(days)"}
            </Text>
          </Card>
        </View>

        <Card colors={colors} style={styles.infoCard}>
          <Text style={[styles.infoTitle, { color: colors?.text ?? "#0F172A" }]}>
            {todayReached
              ? "Today's goal is reached. Nice and steady."
              : "Reach today's goal to continue your streak."}
          </Text>
          <Text style={[styles.infoBody, { color: colors?.muted ?? "#64748B" }]}>
            A streak counts consecutive days where your total reaches your daily goal. If you miss a
            day or do not reach the goal, the current streak resets. The streak is informational
            only — there are no rewards, coins, prizes, or leaderboards.
          </Text>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { padding: 20 },
  statsRow: { flexDirection: "row", gap: 12 },
  statCard: { flex: 1, alignItems: "center", paddingVertical: 24 },
  statValue: { fontSize: 40, fontWeight: "800" },
  statLabel: { fontSize: 13, marginTop: 6, textAlign: "center" },
  infoCard: { marginTop: 16 },
  infoTitle: { fontSize: 16, fontWeight: "700", marginBottom: 8 },
  infoBody: { fontSize: 14, lineHeight: 21 },
});
