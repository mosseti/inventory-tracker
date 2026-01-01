import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { InventoryItem } from './types';
import { deriveInventoryStatus } from './services/inventoryStatus';

export interface InventoryState {
  items: InventoryItem[];
}

const initialState: InventoryState = {
  items: [],
};
const inventorySlice = createSlice({
  name: 'inventory',
  initialState,
  reducers: {
    addItem(state, action: PayloadAction<Omit<InventoryItem, 'status'>>) {
      const item = action.payload;

      state.items.push({
        ...item,
        status: deriveInventoryStatus(
          item.quantity,
          item.reorderLevel
        ),
      });
    },

    updateItem(
      state,
      action: PayloadAction<{
        id: string;
        changes: Partial<Omit<InventoryItem, 'id' | 'status'>>;
      }>
    ) {
      const existing = state.items.find(
        (item) => item.id === action.payload.id
      );

      if (!existing) return;

      Object.assign(existing, action.payload.changes);

      existing.status = deriveInventoryStatus(
        existing.quantity,
        existing.reorderLevel
      );

      existing.updatedAt = new Date().toISOString();
    },

    removeItem(state, action: PayloadAction<string>) {
      state.items = state.items.filter(
        (item) => item.id !== action.payload
      );
    },

    adjustQuantity(
      state,
      action: PayloadAction<{ id: string; delta: number }>
    ) {
      const item = state.items.find(
        (i) => i.id === action.payload.id
      );

      if (!item) return;

      item.quantity = Math.max(0, item.quantity + action.payload.delta);

      item.status = deriveInventoryStatus(
        item.quantity,
        item.reorderLevel
      );

      item.updatedAt = new Date().toISOString();
    },
  },
});
export const {
  addItem,
  updateItem,
  removeItem,
  adjustQuantity,
} = inventorySlice.actions;

export default inventorySlice.reducer;
