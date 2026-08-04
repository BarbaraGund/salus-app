import AsyncStorage from "@react-native-async-storage/async-storage";

export const KEYS = {
  USER: "@salus:user",
  SESSION: "@salus:session",
  HISTORY: "@salus:history",
  SETTINGS: "@salus:settings",
  BAND: "@salus:band",
  APPOINTMENTS: "@salus:appointments",
};

export async function getItem(key) {
  try {
    const raw = await AsyncStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    console.warn("storage getItem error", key, e);
    return null;
  }
}

export async function setItem(key, value) {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (e) {
    console.warn("storage setItem error", key, e);
    return false;
  }
}

export async function removeItem(key) {
  try {
    await AsyncStorage.removeItem(key);
    return true;
  } catch (e) {
    console.warn("storage removeItem error", key, e);
    return false;
  }
}
