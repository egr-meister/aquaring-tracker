import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from "react";

import { loadAppData, saveAppData, clearAppData } from "../storage/storage";
import { defaultAppData, mergeAppData, defaultReminderSettings } from "../storage/defaults";
import { getTheme } from "../theme/themes";
import { computeStreak } from "../utils/streak";
import {
  makeId,
  normalizeGoal,
  entriesForDate,
  lastEntryForDate,
} from "../utils/water";
import { todayString, nowTimeString, nowIso, isValidDateString } from "../utils/date";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [appData, setAppData] = useState(() => mergeAppData(defaultAppData));
  const [ready, setReady] = useState(false);

  // Load persisted data once on mount.
  useEffect(() => {
    let active = true;
    (async () => {
      const loaded = await loadAppData();
      if (active) {
        setAppData(loaded);
        setReady(true);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  // Persist and update state together, always through a safe merge.
  // The updater recomputes the cached streak from the resulting entries.
  const commit = useCallback((updater) => {
    setAppData((prev) => {
      const base = mergeAppData(prev);
      const draft = typeof updater === "function" ? updater(base) : updater;
      const merged = mergeAppData(draft);

      const streak = computeStreak(
        merged.entries,
        merged.settings.dailyGoalMl,
        merged.streak?.best
      );
      const next = { ...merged, streak };

      // Fire-and-forget persistence; save is guarded and never throws.
      saveAppData(next);
      return next;
    });
  }, []);

  const settings = appData?.settings ?? defaultAppData.settings;
  const entries = appData?.entries ?? [];
  const theme = useMemo(() => getTheme(settings?.themeMode), [settings?.themeMode]);

  // ---- Water entries ----

  const addEntry = useCallback(
    (amountMl, label, date) => {
      const amount = Math.max(0, Math.round(Number(amountMl) || 0));
      if (amount <= 0) return;
      const day = isValidDateString(date) ? date : todayString();
      const entry = {
        id: makeId(),
        date: day,
        time: nowTimeString(),
        amountMl: amount,
        label: typeof label === "string" ? label.trim() : "",
        createdAt: nowIso(),
        updatedAt: nowIso(),
      };
      commit((prev) => ({ ...prev, entries: [...prev.entries, entry] }));
    },
    [commit]
  );

  const undoLastForDate = useCallback(
    (date) => {
      const day = isValidDateString(date) ? date : todayString();
      commit((prev) => {
        const last = lastEntryForDate(prev.entries, day);
        if (!last) return prev; // nothing to undo, safe no-op
        const index = prev.entries.lastIndexOf(last);
        if (index < 0) return prev;
        const nextEntries = prev.entries.slice();
        nextEntries.splice(index, 1);
        return { ...prev, entries: nextEntries };
      });
    },
    [commit]
  );

  const deleteEntry = useCallback(
    (entryId) => {
      if (!entryId) return;
      commit((prev) => ({
        ...prev,
        entries: prev.entries.filter((item) => item?.id !== entryId),
      }));
    },
    [commit]
  );

  const editEntry = useCallback(
    (entryId, amountMl, label) => {
      if (!entryId) return;
      const amount = Math.max(0, Math.round(Number(amountMl) || 0));
      commit((prev) => ({
        ...prev,
        entries: prev.entries.map((item) => {
          if (item?.id !== entryId) return item;
          return {
            ...item,
            amountMl: amount > 0 ? amount : Math.max(0, Number(item?.amountMl ?? 0)),
            label: typeof label === "string" ? label.trim() : item?.label ?? "",
            updatedAt: nowIso(),
          };
        }),
      }));
    },
    [commit]
  );

  const resetDay = useCallback(
    (date) => {
      const day = isValidDateString(date) ? date : todayString();
      commit((prev) => ({
        ...prev,
        entries: prev.entries.filter((item) => item?.date !== day),
      }));
    },
    [commit]
  );

  // ---- Settings ----

  const setDailyGoal = useCallback(
    (goalMl) => {
      const goal = normalizeGoal(goalMl);
      commit((prev) => ({
        ...prev,
        settings: { ...prev.settings, dailyGoalMl: goal },
      }));
    },
    [commit]
  );

  const setThemeMode = useCallback(
    (mode) => {
      const themeMode = ["light", "dark", "aqua"].includes(mode) ? mode : "aqua";
      commit((prev) => ({
        ...prev,
        settings: { ...prev.settings, themeMode },
      }));
    },
    [commit]
  );

  const setReminders = useCallback(
    (partial) => {
      commit((prev) => ({
        ...prev,
        settings: {
          ...prev.settings,
          reminders: {
            ...defaultReminderSettings,
            ...prev.settings.reminders,
            ...(partial && typeof partial === "object" ? partial : {}),
          },
        },
      }));
    },
    [commit]
  );

  const setCompactMode = useCallback(
    (value) => {
      commit((prev) => ({
        ...prev,
        settings: { ...prev.settings, compactMode: value === true },
      }));
    },
    [commit]
  );

  const completeOnboarding = useCallback(() => {
    commit((prev) => ({
      ...prev,
      settings: { ...prev.settings, onboardingCompleted: true },
    }));
  }, [commit]);

  const showOnboardingAgain = useCallback(() => {
    commit((prev) => ({
      ...prev,
      settings: { ...prev.settings, onboardingCompleted: false },
    }));
  }, [commit]);

  // ---- Data management ----

  const deleteAllRecords = useCallback(() => {
    commit((prev) => ({ ...prev, entries: [], streak: { current: 0, best: 0 } }));
  }, [commit]);

  const resetAllData = useCallback(async () => {
    await clearAppData();
    const fresh = mergeAppData(defaultAppData);
    setAppData(fresh);
  }, []);

  const value = useMemo(
    () => ({
      ready,
      appData,
      settings,
      entries,
      theme,
      // entries
      addEntry,
      undoLastForDate,
      deleteEntry,
      editEntry,
      resetDay,
      // settings
      setDailyGoal,
      setThemeMode,
      setReminders,
      setCompactMode,
      completeOnboarding,
      showOnboardingAgain,
      // data
      deleteAllRecords,
      resetAllData,
      // helpers
      getEntriesForDate: (date) => entriesForDate(entries, date),
    }),
    [
      ready,
      appData,
      settings,
      entries,
      theme,
      addEntry,
      undoLastForDate,
      deleteEntry,
      editEntry,
      resetDay,
      setDailyGoal,
      setThemeMode,
      setReminders,
      setCompactMode,
      completeOnboarding,
      showOnboardingAgain,
      deleteAllRecords,
      resetAllData,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    // Safe fallback so screens never crash if used outside the provider.
    return {
      ready: false,
      appData: mergeAppData(defaultAppData),
      settings: defaultAppData.settings,
      entries: [],
      theme: getTheme("aqua"),
      addEntry: () => {},
      undoLastForDate: () => {},
      deleteEntry: () => {},
      editEntry: () => {},
      resetDay: () => {},
      setDailyGoal: () => {},
      setThemeMode: () => {},
      setReminders: () => {},
      setCompactMode: () => {},
      completeOnboarding: () => {},
      showOnboardingAgain: () => {},
      deleteAllRecords: () => {},
      resetAllData: async () => {},
      getEntriesForDate: () => [],
    };
  }
  return ctx;
}
