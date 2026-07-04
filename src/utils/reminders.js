import { normalizeGoal, totalForDate, progressFraction } from "./water";
import { todayString, currentHour } from "./date";
import { defaultReminderSettings } from "../storage/defaults";

// In-app reminders ONLY. These produce a gentle text message to show inside the
// app. They never schedule system notifications and never run in the background.
//
// Returns a reminder object { key, text } or null when nothing should be shown.
export function getActiveReminder(entries, goalMl, reminderSettings) {
  const reminders =
    reminderSettings && typeof reminderSettings === "object"
      ? reminderSettings
      : defaultReminderSettings;

  if (reminders?.enabled === false) return null;

  const goal = normalizeGoal(goalMl);
  const today = todayString();
  const total = totalForDate(entries, today);
  const fraction = progressFraction(total, goal);
  const hour = currentHour();

  // Never nag once the goal is reached.
  if (fraction >= 1) return null;

  // Evening: goal not reached late in the day.
  if (reminders?.eveningEnabled !== false && hour >= 20) {
    return {
      key: "evening",
      text: "Add any drinks you missed today.",
    };
  }

  // Afternoon: below 50% after 16:00.
  if (reminders?.afternoonEnabled !== false && hour >= 16 && fraction < 0.5) {
    return {
      key: "afternoon",
      text: "You can still add today's drinks manually.",
    };
  }

  // Morning/late-morning: nothing logged yet after 11:00.
  if (reminders?.morningEnabled !== false && hour >= 11 && total <= 0) {
    return {
      key: "morning",
      text: "No water added today. Add a drink if you had one.",
    };
  }

  return null;
}
