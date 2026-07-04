import React from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useApp } from "../context/AppContext";
import { Card } from "../components/ui";
import { buildDaySummaries, normalizeGoal } from "../utils/water";
import { relativeDateLabel } from "../utils/date";

export default function HistoryScreen({ navigation }) {
  const { theme, settings, entries } = useApp();
  const colors = theme?.colors ?? {};

  const goal = normalizeGoal(settings?.dailyGoalMl);
  const summaries = buildDaySummaries(entries, goal);

  return (
    <SafeAreaView
      style={[styles.safe, { backgroundColor: colors?.background ?? "#FFFFFF" }]}
      edges={["left", "right", "bottom"]}
    >
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={[styles.subtitle, { color: colors?.muted ?? "#64748B" }]}>
          Your daily totals, newest first. All stored on this device.
        </Text>

        {summaries.length === 0 ? (
          <Card colors={colors}>
            <Text style={[styles.empty, { color: colors?.muted ?? "#64748B" }]}>
              No water history yet.
            </Text>
          </Card>
        ) : (
          summaries.map((day) => (
            <TouchableOpacity
              key={day.date}
              activeOpacity={0.8}
              onPress={() => navigation.navigate("DayDetail", { date: day.date })}
            >
              <Card colors={colors} style={styles.dayCard}>
                <View style={styles.dayTop}>
                  <Text style={[styles.dayDate, { color: colors?.text ?? "#0F172A" }]}>
                    {relativeDateLabel(day.date)}
                  </Text>
                  <View
                    style={[
                      styles.badge,
                      {
                        backgroundColor: day.goalReached
                          ? colors?.success ?? "#10B981"
                          : colors?.ringTrack ?? "#E2E8F0",
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.badgeText,
                        { color: day.goalReached ? "#FFFFFF" : colors?.muted ?? "#64748B" },
                      ]}
                    >
                      {day.goalReached ? "Goal reached" : `${day.percent}%`}
                    </Text>
                  </View>
                </View>

                <View style={[styles.track, { backgroundColor: colors?.ringTrack ?? "#E2E8F0" }]}>
                  <View
                    style={[
                      styles.fill,
                      {
                        width: `${Math.min(100, day.percent)}%`,
                        backgroundColor: day.goalReached
                          ? colors?.success ?? "#10B981"
                          : colors?.ring ?? "#14B8A6",
                      },
                    ]}
                  />
                </View>

                <View style={styles.dayBottom}>
                  <Text style={[styles.dayMeta, { color: colors?.text ?? "#0F172A" }]}>
                    {day.totalMl} / {day.goalMl} ml
                  </Text>
                  <Text style={[styles.dayMeta, { color: colors?.muted ?? "#64748B" }]}>
                    {day.count} {day.count === 1 ? "entry" : "entries"}
                  </Text>
                </View>
              </Card>
            </TouchableOpacity>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { padding: 20, paddingBottom: 36 },
  subtitle: { fontSize: 13, marginBottom: 16 },
  empty: { fontSize: 14, textAlign: "center", paddingVertical: 8 },
  dayCard: { marginBottom: 12 },
  dayTop: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  dayDate: { fontSize: 16, fontWeight: "700" },
  badge: { borderRadius: 999, paddingVertical: 4, paddingHorizontal: 10 },
  badgeText: { fontSize: 12, fontWeight: "700" },
  track: { height: 8, borderRadius: 5, marginTop: 12, overflow: "hidden" },
  fill: { height: 8, borderRadius: 5 },
  dayBottom: { flexDirection: "row", justifyContent: "space-between", marginTop: 10 },
  dayMeta: { fontSize: 13, fontWeight: "600" },
});
