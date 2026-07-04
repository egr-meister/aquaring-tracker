// Default values used everywhere. Loaded data is always merged with these,
// so missing fields never crash the app.

export const DEFAULT_GOAL_ML = 2000;
export const MIN_GOAL_ML = 1;
export const MAX_GOAL_ML = 10000;
export const MAX_ENTRY_ML = 5000;

export const DEFAULT_QUICK_AMOUNTS = [150, 250, 330, 500];

export const defaultReminderSettings = {
  enabled: true,
  morningEnabled: true,
  afternoonEnabled: true,
  eveningEnabled: true,
};

export const defaultSettings = {
  onboardingCompleted: false,
  dailyGoalMl: DEFAULT_GOAL_ML,
  themeMode: "aqua",
  compactMode: false,
  reminders: { ...defaultReminderSettings },
};

export const defaultAppData = {
  version: 1,
  entries: [],
  settings: { ...defaultSettings },
  streak: { current: 0, best: 0 },
};

// Merges any partial/corrupted loaded object into a full, safe AppData shape.
export function mergeAppData(loaded) {
  const source = loaded && typeof loaded === "object" ? loaded : {};

  const settingsSource =
    source.settings && typeof source.settings === "object" ? source.settings : {};
  const remindersSource =
    settingsSource.reminders && typeof settingsSource.reminders === "object"
      ? settingsSource.reminders
      : {};
  const streakSource =
    source.streak && typeof source.streak === "object" ? source.streak : {};

  const themeMode = ["light", "dark", "aqua"].includes(settingsSource.themeMode)
    ? settingsSource.themeMode
    : defaultSettings.themeMode;

  const goal = Number(settingsSource.dailyGoalMl);
  const dailyGoalMl =
    Number.isFinite(goal) && goal >= MIN_GOAL_ML && goal <= MAX_GOAL_ML
      ? Math.round(goal)
      : DEFAULT_GOAL_ML;

  const entries = Array.isArray(source.entries)
    ? source.entries.filter((e) => e && typeof e === "object")
    : [];

  return {
    version: 1,
    entries,
    settings: {
      onboardingCompleted: settingsSource.onboardingCompleted === true,
      dailyGoalMl,
      themeMode,
      compactMode: settingsSource.compactMode === true,
      reminders: {
        enabled: remindersSource.enabled !== false,
        morningEnabled: remindersSource.morningEnabled !== false,
        afternoonEnabled: remindersSource.afternoonEnabled !== false,
        eveningEnabled: remindersSource.eveningEnabled !== false,
      },
    },
    streak: {
      current: Math.max(0, Number(streakSource.current ?? 0) || 0),
      best: Math.max(0, Number(streakSource.best ?? 0) || 0),
    },
  };
}
