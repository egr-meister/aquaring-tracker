import AsyncStorage from "@react-native-async-storage/async-storage";

import { defaultAppData, mergeAppData } from "./defaults";

const STORAGE_KEY = "aquaring.appData.v1";

// Loads app data. Handles empty storage and corrupted JSON safely by always
// returning a fully-merged, valid AppData object.
export async function loadAppData() {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return mergeAppData(defaultAppData);
    }
    let parsed = null;
    try {
      parsed = JSON.parse(raw);
    } catch (parseError) {
      // Corrupted JSON -> fall back to defaults instead of crashing.
      return mergeAppData(defaultAppData);
    }
    return mergeAppData(parsed);
  } catch (error) {
    return mergeAppData(defaultAppData);
  }
}

// Persists app data. Returns true on success, false on failure (never throws).
export async function saveAppData(appData) {
  try {
    const safe = mergeAppData(appData);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(safe));
    return true;
  } catch (error) {
    return false;
  }
}

// Completely clears stored data (used by "Reset all local data").
export async function clearAppData() {
  try {
    await AsyncStorage.removeItem(STORAGE_KEY);
    return true;
  } catch (error) {
    return false;
  }
}
