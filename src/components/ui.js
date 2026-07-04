import React from "react";
import { Text, View, StyleSheet, TouchableOpacity } from "react-native";

// Small, reusable UI primitives with safe color fallbacks.

export function PrimaryButton({ label, onPress, colors = {}, disabled = false, style }) {
  const bg = disabled ? colors?.border ?? "#CBD5E1" : colors?.accent ?? "#0EA5E9";
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={disabled ? undefined : onPress}
      disabled={disabled}
      style={[styles.primaryBtn, { backgroundColor: bg }, style]}
    >
      <Text style={styles.primaryText}>{label}</Text>
    </TouchableOpacity>
  );
}

export function SecondaryButton({ label, onPress, colors = {}, style, danger = false }) {
  const border = danger ? colors?.danger ?? "#EF4444" : colors?.border ?? "#E2E8F0";
  const text = danger ? colors?.danger ?? "#EF4444" : colors?.text ?? "#0F172A";
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={[styles.secondaryBtn, { borderColor: border }, style]}
    >
      <Text style={[styles.secondaryText, { color: text }]}>{label}</Text>
    </TouchableOpacity>
  );
}

export function Card({ children, colors = {}, style }) {
  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: colors?.card ?? "#FFFFFF",
          borderColor: colors?.border ?? "#E2E8F0",
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}

export function Divider({ colors = {} }) {
  return <View style={[styles.divider, { backgroundColor: colors?.border ?? "#E2E8F0" }]} />;
}

export function ListRow({ label, value, onPress, colors = {}, danger = false }) {
  const text = danger ? colors?.danger ?? "#EF4444" : colors?.text ?? "#0F172A";
  const content = (
    <View style={styles.row}>
      <Text style={[styles.rowLabel, { color: text }]}>{label}</Text>
      {value ? (
        <Text style={[styles.rowValue, { color: colors?.muted ?? "#64748B" }]}>{value}</Text>
      ) : (
        <Text style={[styles.rowChevron, { color: colors?.muted ?? "#64748B" }]}>{"›"}</Text>
      )}
    </View>
  );
  if (onPress) {
    return (
      <TouchableOpacity activeOpacity={0.7} onPress={onPress}>
        {content}
      </TouchableOpacity>
    );
  }
  return content;
}

const styles = StyleSheet.create({
  primaryBtn: {
    borderRadius: 16,
    paddingVertical: 15,
    paddingHorizontal: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  primaryText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
  secondaryBtn: {
    borderRadius: 16,
    borderWidth: 1.5,
    paddingVertical: 13,
    paddingHorizontal: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  secondaryText: {
    fontSize: 15,
    fontWeight: "600",
  },
  card: {
    borderRadius: 18,
    borderWidth: 1,
    padding: 16,
  },
  divider: {
    height: 1,
    width: "100%",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 14,
  },
  rowLabel: {
    fontSize: 15,
    fontWeight: "600",
    flexShrink: 1,
    paddingRight: 12,
  },
  rowValue: {
    fontSize: 14,
  },
  rowChevron: {
    fontSize: 22,
    fontWeight: "400",
  },
});
