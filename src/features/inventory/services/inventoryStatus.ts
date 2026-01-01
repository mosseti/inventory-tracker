import type { InventoryStatus } from '../types';

export function deriveInventoryStatus(
  quantity: number,
  reorderLevel: number
): InventoryStatus {
  if (quantity === 0) {
    return 'OUT_OF_STOCK';
  }

  if (quantity <= reorderLevel) {
    return 'LOW_STOCK';
  }

  return 'IN_STOCK';
}
