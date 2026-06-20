import { createMMKV } from 'react-native-mmkv';

export const storage = createMMKV({
  id: 'thyroneer-storage',
});

export const loadState = <T>(key: string): T | undefined => {
  try {
    const serializedState = storage.getString(key);
    if (serializedState === null || serializedState === undefined) {
      return undefined;
    }
    return JSON.parse(serializedState) as T;
  } catch (err) {
    console.error('Error loading state from MMKV:', err);
    return undefined;
  }
};

export const saveState = <T>(key: string, state: T): void => {
  try {
    const serializedState = JSON.stringify(state);
    storage.set(key, serializedState);
  } catch (err) {
    console.error('Error saving state to MMKV:', err);
  }
};
