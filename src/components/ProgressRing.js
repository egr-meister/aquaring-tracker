import React from "react";
import { View, Text, StyleSheet } from "react-native";
import Svg, { Circle, G } from "react-native-svg";

// Large circular progress ring. Pure SVG, no animation library, no heavy charts.
// Every value is guarded so it renders safely with empty/default data.
export default function ProgressRing({
  size = 240,
  strokeWidth = 18,
  fraction = 0,
  colors = {},
  percentLabel = "0%",
  centerPrimary = "0 / 0 ml",
  centerSecondary = "",
  goalReached = false,
}) {
  const safeSize = Number.isFinite(size) && size > 0 ? size : 240;
  const stroke = Number.isFinite(strokeWidth) && strokeWidth > 0 ? strokeWidth : 18;
  const safeFraction = Math.min(1, Math.max(0, Number(fraction) || 0));

  const radius = (safeSize - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - safeFraction);

  const trackColor = colors?.ringTrack ?? "#E2E8F0";
  const ringColor = goalReached ? colors?.success ?? "#10B981" : colors?.ring ?? "#14B8A6";
  const textColor = colors?.text ?? "#0F172A";
  const mutedColor = colors?.muted ?? "#64748B";

  return (
    <View style={[styles.wrap, { width: safeSize, height: safeSize }]}>
      <Svg width={safeSize} height={safeSize}>
        <G rotation="-90" origin={`${safeSize / 2}, ${safeSize / 2}`}>
          <Circle
            cx={safeSize / 2}
            cy={safeSize / 2}
            r={radius}
            stroke={trackColor}
            strokeWidth={stroke}
            fill="none"
          />
          <Circle
            cx={safeSize / 2}
            cy={safeSize / 2}
            r={radius}
            stroke={ringColor}
            strokeWidth={stroke}
            fill="none"
            strokeDasharray={`${circumference} ${circumference}`}
            strokeDashoffset={dashOffset}
            strokeLinecap="round"
          />
        </G>
      </Svg>

      <View style={styles.center} pointerEvents="none">
        <Text style={[styles.percent, { color: ringColor }]}>{percentLabel}</Text>
        <Text style={[styles.primary, { color: textColor }]}>{centerPrimary}</Text>
        {centerSecondary ? (
          <Text style={[styles.secondary, { color: mutedColor }]}>{centerSecondary}</Text>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: "center",
    justifyContent: "center",
  },
  center: {
    ...StyleSheet.absoluteFillObject,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
  },
  percent: {
    fontSize: 44,
    fontWeight: "800",
    letterSpacing: 0.5,
  },
  primary: {
    marginTop: 4,
    fontSize: 16,
    fontWeight: "600",
  },
  secondary: {
    marginTop: 2,
    fontSize: 13,
    textAlign: "center",
  },
});
