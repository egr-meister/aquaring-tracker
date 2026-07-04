import { MAX_ENTRY_ML, MIN_GOAL_ML, MAX_GOAL_ML, DEFAULT_GOAL_ML } from "../storage/defaults";
import { isValidDateString } from "./date";

// A tiny, dependency-free id generator (no crypto/native modules needed).
export function makeId() {
  const rand = Math.random().toString(36).slice(2, 10);
  const time = Date.now().toString(36);
  return `${time}-${rand}`;
}

// Clamp a goal to the allowed range, defaulting when invalid.
export function normalizeGoal(value) {
  const n = Number(value);
  if (!Number.isFinite(n) || n <= 0) return DEFAULT_GOAL_ML;
  return Math.min(MAX_GOAL_ML, Math.max(MIN_GOAL_ML, Math.round(n)));
}

// Validate a single entry amount. Returns { ok, value, message }.
export function validateAmount(input) {
  const n = Number(input);
  if (!Number.isFinite(n)) {
    return { ok: false, value: 0, message: "Please enter a number in ml." };
  }
  const rounded = Math.round(n);
  if (rounded <= 0) {
    return { ok: false, value: 0, message: "Amount must be greater than 0 ml." };
  }
  if (rounded > MAX_ENTRY_ML) {
    return {
      ok: false,
      value: 0,
      message: `A single entry cannot exceed ${MAX_ENTRY_ML} ml.`,
    };
  }
  return { ok: true, value: rounded, message: "" };
}

// Validate a daily goal. Returns { ok, value, message }.
export function validateGoal(input) {
  const n = Number(input);
  if (!Number.isFinite(n)) {
    return { ok: false, value: DEFAULT_GOAL_ML, message: "Please enter a number in ml." };
  }
  const rounded = Math.round(n);
  if (rounded <= 0) {
    return { ok: false, value: DEFAULT_GOAL_ML, message: "Goal must be greater than 0 ml." };
  }
  if (rounded > MAX_GOAL_ML) {
    return { ok: false, value: DEFAULT_GOAL_ML, message: `Goal cannot exceed ${MAX_GOAL_ML} ml.` };
  }
  return { ok: true, value: rounded, message: "" };
}

// All entries for a specific date, safely.
export function entriesForDate(entries, date) {
  const list = Array.isArray(entries) ? entries : [];
  if (!isValidDateString(date)) return [];
  return list.filter((item) => item?.date === date);
}

// Sum of ml for a list of entries (guards each amount).
export function sumMl(entries) {
  const list = Array.isArray(entries) ? entries : [];
  return list.reduce((total, item) => total + Math.max(0, Number(item?.amountMl ?? 0)), 0);
}

// Total ml logged on a given date.
export function totalForDate(entries, date) {
  return sumMl(entriesForDate(entries, date));
}

// Progress fraction (0..1), capped for display but based on real total.
export function progressFraction(totalMl, goalMl) {
  const goal = normalizeGoal(goalMl);
  if (goal <= 0) return 0;
  const total = Math.max(0, Number(totalMl ?? 0));
  return Math.min(total / goal, 1);
}

// Percentage integer 0..100 (capped).
export function progressPercent(totalMl, goalMl) {
  return Math.round(progressFraction(totalMl, goalMl) * 100);
}

// Remaining ml until goal (never negative).
export function remainingMl(totalMl, goalMl) {
  const goal = normalizeGoal(goalMl);
  const total = Math.max(0, Number(totalMl ?? 0));
  return Math.max(0, goal - total);
}

// The most recent entry for a date, or null.
export function lastEntryForDate(entries, date) {
  const list = entriesForDate(entries, date);
  return list.length > 0 ? list[list.length - 1] : null;
}

// Distinct dates that have at least one entry, sorted descending (newest first).
export function distinctDatesDesc(entries) {
  const list = Array.isArray(entries) ? entries : [];
  const set = {};
  list.forEach((item) => {
    if (isValidDateString(item?.date)) {
      set[item.date] = true;
    }
  });
  return Object.keys(set).sort((a, b) => (a < b ? 1 : a > b ? -1 : 0));
}

// Build a per-day summary list for the history screen.
export function buildDaySummaries(entries, goalMl) {
  const goal = normalizeGoal(goalMl);
  const dates = distinctDatesDesc(entries);
  return dates.map((date) => {
    const dayEntries = entriesForDate(entries, date);
    const totalMl = sumMl(dayEntries);
    return {
      date,
      totalMl,
      goalMl: goal,
      count: dayEntries.length,
      goalReached: totalMl >= goal,
      percent: progressPercent(totalMl, goal),
    };
  });
}
