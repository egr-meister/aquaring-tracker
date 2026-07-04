import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

// Compact row of quick-add "chips". Tapping a chip adds that amount.
export default function QuickAddChips({ amounts = [], onAdd, colors = {} }) {
  const list = Array.isArray(amounts) ? amounts : [];
  return (
    <View style={styles.wrap}>
      {list.map((amount) => {
        const value = Math.max(0, Number(amount) || 0);
        return (
          <TouchableOpacity
            key={String(amount)}
            activeOpacity={0.8}
            onPress={() => onAdd?.(value)}
            style={[
              styles.chip,
              {
                backgroundColor: colors?.chip ?? "#E0F2FE",
                borderColor: colors?.border ?? "#E2E8F0",
              },
            ]}
          >
            <Text style={[styles.chipAmount, { color: colors?.chipText ?? "#0369A1" }]}>
              +{value}
            </Text>
            <Text style={[styles.chipUnit, { color: colors?.chipText ?? "#0369A1" }]}>ml</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 10,
  },
  chip: {
    minWidth: 74,
    borderRadius: 999,
    borderWidth: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
  },
  chipAmount: {
    fontSize: 16,
    fontWeight: "800",
  },
  chipUnit: {
    fontSize: 12,
    fontWeight: "600",
    marginLeft: 3,
  },
});
