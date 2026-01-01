import { useMemo } from 'react';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import {
  selectInventoryItems,
  selectInventoryStats,
  selectLowStockItems,
  selectOutOfStockItems,
} from '@/features/inventory/selectors';
import {
  addItem,
  adjustQuantity,
  removeItem,
  updateItem,
} from '@/features/inventory/inventory.slice';
import type { InventoryItem } from '@/features/inventory/types';

type NewItemInput = Omit<InventoryItem, 'id' | 'status' | 'createdAt' | 'updatedAt'>;

function makeId() {
  return crypto.randomUUID();
}

function nowIso() {
  return new Date().toISOString();
}

export function useInventory() {
  const dispatch = useAppDispatch();

  const items = useAppSelector(selectInventoryItems);
  const stats = useAppSelector(selectInventoryStats);
  const lowStockItems = useAppSelector(selectLowStockItems);
  const outOfStockItems = useAppSelector(selectOutOfStockItems);

  const actions = useMemo(() => {
    return {
      add: (input: NewItemInput) => {
        const timestamp = nowIso();

        dispatch(
          addItem({
            ...input,
            id: makeId(),
            createdAt: timestamp,
            updatedAt: timestamp,
          })
        );
      },

      remove: (id: string) => dispatch(removeItem(id)),

      adjustQty: (id: string, delta: number) =>
        dispatch(adjustQuantity({ id, delta })),

      update: (
        id: string,
        changes: Partial<Omit<InventoryItem, 'id' | 'status'>>
      ) => dispatch(updateItem({ id, changes })),
    };
  }, [dispatch]);

  return { items, stats, lowStockItems, outOfStockItems, actions };
}
