import { z } from 'zod';
import { createEndpoint, ZiteError } from 'zitejs/backend';
import { zite } from 'zitejs/db';

// Each purchase carries its own bill: the amount the supplier is owed for it, and the payments made so far.
type Item = { productId: string; sku: string; name: string; quantity: number; unitCost: number };
type Payment = { date: string; amount: number; method: string };
const r2 = (n: number) => Math.round(n * 100) / 100;
const read = <T>(s?: string): T[] => { try { return JSON.parse(s || '[]'); } catch { return []; } };
const tidy = (s: string) => s.trim().replace(/\s+/g, ' ');
const bad = (m: string) => new ZiteError(m, 'BAD_REQUEST');
const METHODS = ['Bank Transfer', 'Mobile Money', 'Card', 'Cash'] as const;
const day = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Choose a date');

const rowsOf = async () => (await zite.supplierPurchases.findAll({ limit: 2000 })).records.map((p) => ({
  id: p.id, number: p.purchaseNumber ?? 0, date: (p.purchaseDate ?? '').slice(0, 10), supplierId: p.supplierId ?? '', supplier: p.supplierName ?? '',
  items: read<Item>(p.itemsJson), goods: p.goodsTotal ?? 0, courier: p.courierFee ?? 0, total: r2((p.goodsTotal ?? 0) + (p.courierFee ?? 0)),
  bill: p.billAmount ?? 0, paid: p.amountPaid ?? 0, balance: r2((p.billAmount ?? 0) - (p.amountPaid ?? 0)), payments: read<Payment>(p.paymentsJson), notes: p.notes ?? '',
})).sort((a, b) => b.date.localeCompare(a.date) || b.number - a.number);

/** Adds to (or takes from) the stock of each product. */
async function moveStock(items: Item[], sign: 1 | -1) {
  for (const i of items) {
    const p = await zite.products.findOne({ id: i.productId });
    if (!p) continue;
    // A product without a cost price takes it from this purchase. Existing cost prices stay: they decide past profit.
    const cost = sign === 1 && !p.costPrice && i.unitCost > 0 ? { costPrice: i.unitCost } : {};
    await zite.products.update({ id: p.id, record: { stockLevel: (p.stockLevel ?? 0) + sign * i.quantity, ...cost } as never });
  }
}

export default createEndpoint({
  description: 'Suppliers, the stock bought from them, and their bills until they are paid',
  inputSchema: z.discriminatedUnion('action', [
    z.object({ action: z.literal('list') }),
    z.object({ action: z.literal('saveSupplier'), id: z.string().optional(), name: z.string().trim().min(1, 'Enter a name').max(200), phone: z.string().trim().max(50), notes: z.string().trim().max(1000) }),
    z.object({ action: z.literal('deleteSupplier'), id: z.string() }),
    z.object({
      action: z.literal('buy'), supplier: z.string().trim().min(1, 'Name the supplier').max(200), date: day, notes: z.string().trim().max(1000),
      lines: z.array(z.object({ productId: z.string(), quantity: z.number().positive(), unitCost: z.number().min(0) })).min(1, 'Add at least one product').max(200),
      courier: z.number().min(0), courierPaidApart: z.boolean(), paidBy: z.enum(METHODS).optional(),
    }),
    z.object({ action: z.literal('addBill'), supplierId: z.string(), amount: z.number().positive(), date: day, notes: z.string().trim().max(1000) }),
    z.object({ action: z.literal('deletePurchase'), id: z.string() }),
    z.object({ action: z.literal('pay'), supplierId: z.string(), purchaseId: z.string().optional(), amount: z.number().positive(), method: z.enum(METHODS), date: day }),
    z.object({ action: z.literal('undoPayment'), id: z.string() }),
  ]),
  outputSchema: z.object({}),
  execute: async ({ input }) => {
    const suppliers = async () => (await zite.suppliers.findAll({ limit: 2000 })).records;
    const same = (a: string | undefined, b: string) => tidy(a ?? '').toLowerCase() === tidy(b).toLowerCase();

    if (input.action === 'saveSupplier') {
      if ((await suppliers()).some((s) => s.id !== input.id && same(s.supplierName, input.name))) throw bad('This supplier is already on the list.');
      const record = { supplierName: tidy(input.name), phone: input.phone, notes: input.notes };
      if (input.id) await zite.suppliers.update({ id: input.id, record });
      else await zite.suppliers.create({ record });
    }
    if (input.action === 'deleteSupplier') {
      if ((await rowsOf()).some((p) => p.supplierId === input.id && p.balance !== 0)) throw bad('This supplier still has open bills. Settle them first.');
      await zite.suppliers.delete({ id: input.id });
    }
    if (input.action === 'buy') {
      const { records } = await zite.products.findAll({ limit: 2000 });
      const items = input.lines.map((l): Item => {
        const p = records.find((x) => x.id === l.productId);
        if (!p) throw bad('A product on this purchase no longer exists.');
        return { ...l, sku: p.sku ?? '', name: p.productName ?? '' };
      });
      const supplier = (await suppliers()).find((s) => same(s.supplierName, input.supplier)) ?? (await zite.suppliers.create({ record: { supplierName: tidy(input.supplier), phone: '', notes: '' } }));
      const goodsTotal = r2(items.reduce((a, i) => a + i.quantity * i.unitCost, 0)), courierFee = r2(input.courier);
      const billAmount = r2(goodsTotal + (input.courierPaidApart ? 0 : courierFee));
      const payments: Payment[] = input.paidBy && billAmount > 0 ? [{ date: input.date, amount: billAmount, method: input.paidBy }] : [];
      await zite.supplierPurchases.create({
        record: { purchaseDate: input.date, supplierId: supplier.id, supplierName: supplier.supplierName ?? input.supplier, itemsJson: JSON.stringify(items), goodsTotal, courierFee, billAmount, amountPaid: payments.length ? billAmount : 0, paymentsJson: JSON.stringify(payments), notes: input.notes },
      });
      await moveStock(items, 1);
    }
    if (input.action === 'addBill') {
      const s = await zite.suppliers.findOne({ id: input.supplierId });
      if (!s) throw bad('This supplier no longer exists.');
      const amount = r2(input.amount);
      await zite.supplierPurchases.create({
        record: { purchaseDate: input.date, supplierId: s.id, supplierName: s.supplierName ?? '', itemsJson: '[]', goodsTotal: amount, courierFee: 0, billAmount: amount, amountPaid: 0, paymentsJson: '[]', notes: input.notes },
      });
    }
    if (input.action === 'deletePurchase') {
      const p = (await rowsOf()).find((x) => x.id === input.id);
      if (!p) throw bad('This purchase no longer exists.');
      if (p.paid) throw bad('This purchase has payments. Undo them first.');
      await zite.supplierPurchases.delete({ id: p.id });
      await moveStock(p.items, -1);
    }
    if (input.action === 'pay') {
      const all = (await rowsOf()).filter((p) => p.supplierId === input.supplierId);
      const open = (input.purchaseId ? all.filter((p) => p.id === input.purchaseId) : all.reverse()).filter((p) => p.balance > 0);
      const owed = r2(open.reduce((a, p) => a + p.balance, 0));
      let left = r2(input.amount);
      if (left > owed) throw bad(owed > 0 ? `Only KES ${owed.toLocaleString('en-US')} is owed.` : 'Nothing is owed here.');
      for (const p of open) {
        if (left <= 0) break;
        const part = Math.min(left, p.balance);
        await zite.supplierPurchases.update({ id: p.id, record: { amountPaid: r2(p.paid + part), paymentsJson: JSON.stringify([...p.payments, { date: input.date, amount: part, method: input.method }]) } });
        left = r2(left - part);
      }
    }
    if (input.action === 'undoPayment') {
      const p = (await rowsOf()).find((x) => x.id === input.id);
      const last = p?.payments.at(-1);
      if (!p || !last) throw bad('This bill has no payments.');
      await zite.supplierPurchases.update({ id: p.id, record: { amountPaid: r2(p.paid - last.amount), paymentsJson: JSON.stringify(p.payments.slice(0, -1)) } });
    }

    const [list, purchases] = await Promise.all([suppliers(), rowsOf()]);
    const sum = (rows: typeof purchases, k: 'bill' | 'paid' | 'balance') => r2(rows.reduce((a, p) => a + p[k], 0));
    const nameOf = new Map(list.map((s) => [s.id, s.supplierName ?? '']));
    return {
      purchases: purchases.map((p) => ({ ...p, supplier: nameOf.get(p.supplierId) ?? p.supplier })),
      suppliers: list.map((s) => {
        const mine = purchases.filter((p) => p.supplierId === s.id);
        return { id: s.id, name: s.supplierName ?? '', phone: s.phone ?? '', notes: s.notes ?? '', billed: sum(mine, 'bill'), paid: sum(mine, 'paid'), owed: sum(mine, 'balance'), unpaid: mine.filter((p) => p.balance > 0).length, last: mine[0]?.date ?? '' };
      }).sort((a, b) => b.owed - a.owed || a.name.localeCompare(b.name)),
    };
  },
});
