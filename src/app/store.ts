import { configureStore } from '@reduxjs/toolkit';
import inventoryReducer from '@/features/inventory/inventory.slice';
import { loadInventoryState, saveInventoryState } from '@/lib/storage';

const preloadedInventory = loadInventoryState<ReturnType<typeof inventoryReducer>>();

export const store = configureStore({
  reducer: {
    inventory: inventoryReducer,
  },
  preloadedState: preloadedInventory
    ? { inventory: preloadedInventory }
    : undefined,
});
store.subscribe(() => {
  const state = store.getState();
  saveInventoryState(state.inventory);
});
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
