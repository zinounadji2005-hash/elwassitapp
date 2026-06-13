import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = '@elwassit:favorites:v1';

export async function getFavorites() {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.warn('getFavorites error:', e);
    return [];
  }
}

export async function addFavorite(item) {
  try {
    const list = await getFavorites();
    if (list.find(x => x.id === item.id)) return list;
    const next = [{ ...item, savedAt: Date.now() }, ...list];
    await AsyncStorage.setItem(KEY, JSON.stringify(next));
    return next;
  } catch (e) {
    console.warn('addFavorite error:', e);
    return [];
  }
}

export async function removeFavorite(id) {
  try {
    const list = await getFavorites();
    const next = list.filter(x => x.id !== id);
    await AsyncStorage.setItem(KEY, JSON.stringify(next));
    return next;
  } catch (e) {
    console.warn('removeFavorite error:', e);
    return [];
  }
}

export async function isFavorite(id) {
  const list = await getFavorites();
  return list.some(x => x.id === id);
}

export async function clearFavorites() {
  await AsyncStorage.removeItem(KEY);
}
