import React from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useApp } from "../context/AppContext";
import { THEMES } from "../theme/themes";

const OPTIONS = [
  { key: "light", label: "Light", desc: "White background, deep blue-gray text." },
  { key: "dark", label: "Dark", desc: "Deep navy background, soft aqua accents." },
  { key: "aqua", label: "Aqua", desc: "Pale aqua background, deep teal text." },
];

function Swatch({ mode }) {
  const c = THEMES[mode]?.colors ?? {};
  return (
    <View style={[styles.swatch, { backgroundColor: c.background, borderColor: c.border }]}>
      <View style={[styles.swatchRing, { borderColor: c.ring }]} />
      <View style={[styles.swatchDot, { backgroundColor: c.accent }]} />
    </View>
  );
}

export default function ThemeSettingsScreen() {
  const { theme, settings, setThemeMode } = useApp();
  const colors = theme?.colors ?? {};
  const active = settings?.themeMode ?? "aqua";

  return (
    <SafeAreaView
      style={[styles.safe, { backgroundColor: colors?.background ?? "#FFFFFF" }]}
      edges={["left", "right", "bottom"]}
    >
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[styles.subtitle, { color: colors?.muted ?? "#64748B" }]}>
          Pick a theme. Your choice is saved on this device and stays after restart.
        </Text>

        {OPTIONS.map((opt) => {
          const selected = active === opt.key;
          return (
            <TouchableOpacity
              key={opt.key}
              activeOpacity={0.85}
              onPress={() => setThemeMode(opt.key)}
              style={[
                styles.option,
                {
                  backgroundColor: colors?.card ?? "#FFFFFF",
                  borderColor: selected ? colors?.accent ?? "#0EA5E9" : colors?.border ?? "#E2E8F0",
                  borderWidth: selected ? 2 : 1,
                },
              ]}
            >
              <Swatch mode={opt.key} />
              <View style={styles.optionText}>
                <Text style={[styles.optionLabel, { color: colors?.text ?? "#0F172A" }]}>
                  {opt.label}
                </Text>
                <Text style={[styles.optionDesc, { color: colors?.muted ?? "#64748B" }]}>
                  {opt.desc}
                </Text>
              </View>
              <View
                style={[
                  styles.radio,
                  { borderColor: selected ? colors?.accent ?? "#0EA5E9" : colors?.border ?? "#E2E8F0" },
                ]}
              >
                {selected ? (
                  <View style={[styles.radioDot, { backgroundColor: colors?.accent ?? "#0EA5E9" }]} />
                ) : null}
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { padding: 20 },
  subtitle: { fontSize: 13, marginBottom: 16, lineHeight: 19 },
  option: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
  },
  swatch: {
    width: 48,
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  swatchRing: { width: 26, height: 26, borderRadius: 13, borderWidth: 4 },
  swatchDot: { position: "absolute", width: 8, height: 8, borderRadius: 4 },
  optionText: { flex: 1, paddingHorizontal: 14 },
  optionLabel: { fontSize: 16, fontWeight: "700" },
  optionDesc: { fontSize: 13, marginTop: 2 },
  radio: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, alignItems: "center", justifyContent: "center" },
  radioDot: { width: 10, height: 10, borderRadius: 5 },
});
