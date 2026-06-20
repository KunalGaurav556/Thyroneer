import { configureStore } from '@reduxjs/toolkit';
import { rootReducer } from './rootReducer';
import { loadState, saveState } from '../services/storage';

// Load persisted counter state or other states if any
const preloadedState = {
  counter: loadState<{ value: number }>('counter_state') || { value: 0 },
};

export const store = configureStore({
  reducer: rootReducer,
  preloadedState,
});

// Subscribe to store changes to save counter state to MMKV
store.subscribe(() => {
  saveState('counter_state', store.getState().counter);
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;