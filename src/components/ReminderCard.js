import React from "react";
import { View, Text, StyleSheet } from "react-native";

// Calm, non-urgent in-app reminder card. Shown only while the app is open.
// It is never a system notification.
export default function ReminderCard({ text, colors = {} }) {
  if (!text) return null;
  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: colors?.reminderBg ?? "#ECFEFF",
          borderColor: colors?.reminderBorder ?? "#A5F3FC",
        },
      ]}
    >
      <View style={[styles.dot, { backgroundColor: colors?.ring ?? "#14B8A6" }]} />
      <View style={styles.textWrap}>
        <Text style={[styles.title, { color: colors?.reminderText ?? "#0E7490" }]}>Reminder</Text>
        <Text style={[styles.body, { color: colors?.reminderText ?? "#0E7490" }]}>{text}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "flex-start",
    borderRadius: 16,
    borderWidth: 1,
    padding: 14,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginTop: 4,
    marginRight: 12,
  },
  textWrap: {
    flex: 1,
  },
  title: {
    fontSize: 12,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.6,
    marginBottom: 2,
  },
  body: {
    fontSize: 14,
    fontWeight: "500",
    lineHeight: 20,
  },
});
