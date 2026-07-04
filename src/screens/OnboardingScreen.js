import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Svg, { Circle } from "react-native-svg";

import { useApp } from "../context/AppContext";
import { PrimaryButton, SecondaryButton } from "../components/ui";

function RingMark({ colors }) {
  return (
    <View style={styles.markWrap}>
      <Svg width={120} height={120}>
        <Circle cx={60} cy={60} r={48} stroke={colors?.ringTrack ?? "#E2E8F0"} strokeWidth={12} fill="none" />
        <Circle
          cx={60}
          cy={60}
          r={48}
          stroke={colors?.ring ?? "#14B8A6"}
          strokeWidth={12}
          fill="none"
          strokeDasharray={`${2 * Math.PI * 48 * 0.66} ${2 * Math.PI * 48}`}
          strokeLinecap="round"
          rotation="-90"
          origin="60, 60"
        />
        <Circle cx={60} cy={64} r={9} fill={colors?.accent ?? "#0EA5E9"} />
      </Svg>
    </View>
  );
}

export default function OnboardingScreen({ navigation }) {
  const { theme, completeOnboarding } = useApp();
  const colors = theme?.colors ?? {};

  const finish = () => {
    completeOnboarding();
    navigation.reset({ index: 0, routes: [{ name: "Home" }] });
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors?.background ?? "#FFFFFF" }]}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <RingMark colors={colors} />

        <Text style={[styles.title, { color: colors?.text ?? "#0F172A" }]}>AquaRing Tracker</Text>
        <Text style={[styles.tagline, { color: colors?.muted ?? "#64748B" }]}>
          Track water with one clear progress ring.
        </Text>

        <View style={styles.points}>
          <Point colors={colors} text="Tap quick amounts and watch today's ring fill." />
          <Point colors={colors} text="Water intake is entered manually." />
          <Point colors={colors} text="No sensors. No Health Connect. No account. Works offline." />
          <Point colors={colors} text="Everything is stored locally on this device." />
        </View>

        <View
          style={[
            styles.note,
            { backgroundColor: colors?.panel ?? "#EFF6FF", borderColor: colors?.border ?? "#E2E8F0" },
          ]}
        >
          <Text style={[styles.noteText, { color: colors?.muted ?? "#64748B" }]}>
            AquaRing Tracker is a manual water tracker. It does not detect drinking automatically and
            does not connect to Health Connect, Google Fit, sensors, or wearable devices.
          </Text>
        </View>

        <View style={styles.actions}>
          <PrimaryButton label="Start Tracking" colors={colors} onPress={finish} />
          <SecondaryButton label="Skip" colors={colors} onPress={finish} style={styles.skip} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function Point({ text, colors }) {
  return (
    <View style={styles.point}>
      <View style={[styles.pointDot, { backgroundColor: colors?.ring ?? "#14B8A6" }]} />
      <Text style={[styles.pointText, { color: colors?.text ?? "#0F172A" }]}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { padding: 24, paddingBottom: 40, alignItems: "center" },
  markWrap: { marginTop: 20, marginBottom: 12 },
  title: { fontSize: 28, fontWeight: "800", textAlign: "center" },
  tagline: { fontSize: 16, textAlign: "center", marginTop: 8, marginBottom: 24 },
  points: { alignSelf: "stretch", gap: 14 },
  point: { flexDirection: "row", alignItems: "flex-start" },
  pointDot: { width: 8, height: 8, borderRadius: 4, marginTop: 7, marginRight: 12 },
  pointText: { fontSize: 15, flex: 1, lineHeight: 22 },
  note: { alignSelf: "stretch", borderRadius: 14, borderWidth: 1, padding: 14, marginTop: 24 },
  noteText: { fontSize: 13, lineHeight: 19 },
  actions: { alignSelf: "stretch", marginTop: 28, gap: 12 },
  skip: {},
});
