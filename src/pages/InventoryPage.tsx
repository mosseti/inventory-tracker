import { useMemo, useState } from 'react';
import { useInventory } from '@/features/inventory/hooks/useInventory';

type FormState = {
  name: string;
  sku: string;
  quantity: string;
  reorderLevel: string;
};

function statusBadge(status: 'IN_STOCK' | 'LOW_STOCK' | 'OUT_OF_STOCK') {
  if (status === 'IN_STOCK') return { cls: 'badge good', label: 'In stock' };
  if (status === 'LOW_STOCK') return { cls: 'badge warn', label: 'Low stock' };
  return { cls: 'badge bad', label: 'Out of stock' };
}

export function InventoryPage() {
  const { items, stats, actions } = useInventory();

  const [q, setQ] = useState('');
  const [form, setForm] = useState<FormState>({
    name: '',
    sku: '',
    quantity: '0',
    reorderLevel: '5',
  });

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query) return items;
    return items.filter(
      (i) =>
        i.name.toLowerCase().includes(query) ||
        i.sku.toLowerCase().includes(query)
    );
  }, [items, q]);

  const canSubmit =
    form.name.trim().length >= 2 &&
    form.sku.trim().length >= 2 &&
    Number.isFinite(Number(form.quantity)) &&
    Number.isFinite(Number(form.reorderLevel)) &&
    Number(form.quantity) >= 0 &&
    Number(form.reorderLevel) >= 0;

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSubmit) return;

    actions.add({
      name: form.name.trim(),
      sku: form.sku.trim(),
      quantity: Number(form.quantity),
      reorderLevel: Number(form.reorderLevel),
    });

    setForm({ name: '', sku: '', quantity: '0', reorderLevel: '5' });
  }

  return (
    <div className="container">
      <header className="header">
        <div>
          <h1 className="h1">Inventory Tracker</h1>
          <p className="sub">
            React + TypeScript + Redux Toolkit • domain-driven structure
          </p>
        </div>

        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search by name or SKU..."
          aria-label="Search"
          style={{ maxWidth: 320 }}
        />
      </header>

      <section className="card" style={{ marginBottom: 16 }}>
        <p className="cardTitle">Overview</p>
        <div className="kpis">
          <div className="kpi">
            <div className="kpiVal">{stats.totalSkus}</div>
            <div className="kpiLab">SKUs</div>
          </div>
          <div className="kpi">
            <div className="kpiVal">{stats.totalUnits}</div>
            <div className="kpiLab">Total units</div>
          </div>
          <div className="kpi">
            <div className="kpiVal">{stats.lowStock}</div>
            <div className="kpiLab">Low stock</div>
          </div>
          <div className="kpi">
            <div className="kpiVal">{stats.outOfStock}</div>
            <div className="kpiLab">Out of stock</div>
          </div>
        </div>
      </section>

      <div className="grid">
        <aside className="card">
          <p className="cardTitle">Add item</p>

          <form onSubmit={onSubmit}>
            <label>Name</label>
            <input
              value={form.name}
              onChange={(e) => setForm((s) => ({ ...s, name: e.target.value }))}
              placeholder="e.g., USB-C Cable"
            />

            <label>SKU</label>
            <input
              value={form.sku}
              onChange={(e) => setForm((s) => ({ ...s, sku: e.target.value }))}
              placeholder="e.g., CBL-UC-001"
            />

            <div className="row">
              <div className="col">
                <label>Quantity</label>
                <input
                  value={form.quantity}
                  onChange={(e) =>
                    setForm((s) => ({ ...s, quantity: e.target.value }))
                  }
                  inputMode="numeric"
                />
              </div>
              <div className="col">
                <label>Reorder level</label>
                <input
                  value={form.reorderLevel}
                  onChange={(e) =>
                    setForm((s) => ({ ...s, reorderLevel: e.target.value }))
                  }
                  inputMode="numeric"
                />
              </div>
            </div>

            <div style={{ marginTop: 12 }} className="actions">
              <button type="submit" disabled={!canSubmit}>
                Add item
              </button>
            </div>
          </form>
        </aside>

        <section className="card">
          <p className="cardTitle">Inventory</p>

          {filtered.length === 0 ? (
            <p className="sub" style={{ marginTop: 8 }}>
              No items yet. Add your first SKU on the left.
            </p>
          ) : (
            <table className="table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>SKU</th>
                  <th>Qty</th>
                  <th>Status</th>
                  <th style={{ width: 190 }} />
                </tr>
              </thead>
              <tbody>
                {filtered.map((item) => {
                  const b = statusBadge(item.status);
                  return (
                    <tr key={item.id}>
                      <td>{item.name}</td>
                      <td>{item.sku}</td>
                      <td>{item.quantity}</td>
                      <td>
                        <span className={b.cls}>
                          <span className="dot" />
                          {b.label}
                        </span>
                      </td>
                      <td>
                        <div className="actions">
                          <button
                            type="button"
                            className="secondary"
                            onClick={() => actions.adjustQty(item.id, -1)}
                            disabled={item.quantity === 0}
                          >
                            -1
                          </button>
                          <button
                            type="button"
                            className="secondary"
                            onClick={() => actions.adjustQty(item.id, +1)}
                          >
                            +1
                          </button>
                          <button
                            type="button"
                            className="danger"
                            onClick={() => actions.remove(item.id)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </section>
      </div>
    </div>
  );
}
