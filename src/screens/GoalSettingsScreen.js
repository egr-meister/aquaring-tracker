import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useApp } from "../context/AppContext";
import { PrimaryButton, SecondaryButton, Card } from "../components/ui";
import { validateGoal, normalizeGoal } from "../utils/water";
import { DEFAULT_GOAL_ML, MAX_GOAL_ML } from "../storage/defaults";

const PRESETS = [1500, 2000, 2500, 3000];

export default function GoalSettingsScreen({ navigation }) {
  const { theme, settings, setDailyGoal } = useApp();
  const colors = theme?.colors ?? {};

  const currentGoal = normalizeGoal(settings?.dailyGoalMl);
  const [value, setValue] = useState(String(currentGoal));
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

  const save = () => {
    const result = validateGoal(value);
    if (!result.ok) {
      setError(result.message);
      setSaved(false);
      return;
    }
    setError("");
    setDailyGoal(result.value);
    setSaved(true);
  };

  const resetDefault = () => {
    setValue(String(DEFAULT_GOAL_ML));
    setDailyGoal(DEFAULT_GOAL_ML);
    setError("");
    setSaved(true);
  };

  return (
    <SafeAreaView
      style={[styles.safe, { backgroundColor: colors?.background ?? "#FFFFFF" }]}
      edges={["left", "right", "bottom"]}
    >
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <Card colors={colors}>
            <Text style={[styles.label, { color: colors?.text ?? "#0F172A" }]}>
              Daily water goal (ml)
            </Text>
            <TextInput
              value={value}
              onChangeText={(t) => {
                setValue(t.replace(/[^0-9]/g, ""));
                if (error) setError("");
                setSaved(false);
              }}
              keyboardType="number-pad"
              placeholder={String(DEFAULT_GOAL_ML)}
              placeholderTextColor={colors?.muted ?? "#94A3B8"}
              maxLength={5}
              style={[
                styles.input,
                {
                  color: colors?.text ?? "#0F172A",
                  borderColor: colors?.border ?? "#E2E8F0",
                  backgroundColor: colors?.panel ?? "#F1F5F9",
                },
              ]}
            />

            <View style={styles.presets}>
              {PRESETS.map((p) => (
                <SecondaryButton
                  key={p}
                  label={`${p}`}
                  colors={colors}
                  style={styles.preset}
                  onPress={() => {
                    setValue(String(p));
                    setError("");
                    setSaved(false);
                  }}
                />
              ))}
            </View>

            {error ? (
              <Text style={[styles.error, { color: colors?.danger ?? "#EF4444" }]}>{error}</Text>
            ) : saved ? (
              <Text style={[styles.saved, { color: colors?.success ?? "#10B981" }]}>
                Goal saved.
              </Text>
            ) : (
              <Text style={[styles.helper, { color: colors?.muted ?? "#64748B" }]}>
                Must be between 1 and {MAX_GOAL_ML} ml.
              </Text>
            )}
          </Card>

          <View style={styles.actions}>
            <PrimaryButton label="Save Goal" colors={colors} onPress={save} />
            <SecondaryButton label="Reset to default (2000 ml)" colors={colors} onPress={resetDefault} />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  flex: { flex: 1 },
  content: { padding: 20 },
  label: { fontSize: 14, fontWeight: "700", marginBottom: 8 },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 20,
    fontWeight: "700",
  },
  presets: { flexDirection: "row", gap: 8, marginTop: 12 },
  preset: { flex: 1, paddingVertical: 10 },
  error: { marginTop: 12, fontSize: 13, fontWeight: "600" },
  saved: { marginTop: 12, fontSize: 13, fontWeight: "600" },
  helper: { marginTop: 12, fontSize: 13 },
  actions: { marginTop: 20, gap: 12 },
});
