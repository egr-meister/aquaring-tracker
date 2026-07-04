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
import { validateAmount } from "../utils/water";
import { todayString, relativeDateLabel, safeDateString } from "../utils/date";
import { MAX_ENTRY_ML } from "../storage/defaults";

export default function AddCustomScreen({ navigation, route }) {
  const { theme, addEntry, editEntry } = useApp();
  const colors = theme?.colors ?? {};

  const params = route?.params ?? {};
  const date = safeDateString(params?.date ?? todayString());
  const editId = params?.entryId ?? null;

  const [amount, setAmount] = useState(
    params?.initialAmount != null ? String(params.initialAmount) : ""
  );
  const [label, setLabel] = useState(
    typeof params?.initialLabel === "string" ? params.initialLabel : ""
  );
  const [error, setError] = useState("");

  const submit = () => {
    const result = validateAmount(amount);
    if (!result.ok) {
      setError(result.message);
      return;
    }
    setError("");
    if (editId) {
      editEntry(editId, result.value, label);
    } else {
      addEntry(result.value, label, date);
    }
    navigation.goBack();
  };

  const isEdit = Boolean(editId);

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
          <Text style={[styles.dateLabel, { color: colors?.muted ?? "#64748B" }]}>
            {isEdit ? "Editing entry" : `Adding to ${relativeDateLabel(date)}`}
          </Text>

          <Card colors={colors} style={styles.card}>
            <Text style={[styles.fieldLabel, { color: colors?.text ?? "#0F172A" }]}>Amount (ml)</Text>
            <TextInput
              value={amount}
              onChangeText={(t) => {
                setAmount(t.replace(/[^0-9]/g, ""));
                if (error) setError("");
              }}
              keyboardType="number-pad"
              placeholder="e.g. 400"
              placeholderTextColor={colors?.muted ?? "#94A3B8"}
              style={[
                styles.input,
                {
                  color: colors?.text ?? "#0F172A",
                  borderColor: colors?.border ?? "#E2E8F0",
                  backgroundColor: colors?.panel ?? "#F1F5F9",
                },
              ]}
              maxLength={5}
            />

            <Text style={[styles.fieldLabel, { color: colors?.text ?? "#0F172A", marginTop: 16 }]}>
              Label (optional)
            </Text>
            <TextInput
              value={label}
              onChangeText={setLabel}
              placeholder="e.g. Glass, Bottle, Tea"
              placeholderTextColor={colors?.muted ?? "#94A3B8"}
              style={[
                styles.input,
                {
                  color: colors?.text ?? "#0F172A",
                  borderColor: colors?.border ?? "#E2E8F0",
                  backgroundColor: colors?.panel ?? "#F1F5F9",
                },
              ]}
              maxLength={40}
            />

            {error ? (
              <Text style={[styles.error, { color: colors?.danger ?? "#EF4444" }]}>{error}</Text>
            ) : (
              <Text style={[styles.helper, { color: colors?.muted ?? "#64748B" }]}>
                Enter a value between 1 and {MAX_ENTRY_ML} ml.
              </Text>
            )}
          </Card>

          <View style={styles.actions}>
            <PrimaryButton label={isEdit ? "Save Changes" : "Add Water"} colors={colors} onPress={submit} />
            <SecondaryButton label="Cancel" colors={colors} onPress={() => navigation.goBack()} />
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
  dateLabel: { fontSize: 14, marginBottom: 12 },
  card: {},
  fieldLabel: { fontSize: 14, fontWeight: "700", marginBottom: 8 },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 18,
    fontWeight: "600",
  },
  error: { marginTop: 12, fontSize: 13, fontWeight: "600" },
  helper: { marginTop: 12, fontSize: 13 },
  actions: { marginTop: 20, gap: 12 },
});
