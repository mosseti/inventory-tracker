import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '@/app/store';

const selectInventoryState = (state: RootState) => state.inventory;

export const selectInventoryItems = createSelector(
  [selectInventoryState],
  (inventory) => inventory.items
);

export const selectLowStockItems = createSelector(
  [selectInventoryItems],
  (items) => items.filter((i) => i.status === 'LOW_STOCK')
);

export const selectOutOfStockItems = createSelector(
  [selectInventoryItems],
  (items) => items.filter((i) => i.status === 'OUT_OF_STOCK')
);

export const selectInventoryStats = createSelector(
  [selectInventoryItems],
  (items) => {
    const totalSkus = items.length;
    const totalUnits = items.reduce((sum, i) => sum + i.quantity, 0);
    const lowStock = items.filter((i) => i.status === 'LOW_STOCK').length;
    const outOfStock = items.filter((i) => i.status === 'OUT_OF_STOCK').length;

    return { totalSkus, totalUnits, lowStock, outOfStock };
  }
);
