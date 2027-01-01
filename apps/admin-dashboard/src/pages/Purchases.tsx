import { useMemo, useState, type ReactNode } from 'react';
import type { SuppliersOutputType } from 'zitejs/api';
import { Button } from '@project/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@project/components/ui/dialog';
import DateRange, { Range, inRange } from '@project/components/date-range';
import { PageHeader, Stat, kes } from '@project/components/app-shell';
import { showDate } from '@project/components/lib/dates';
import { Plus } from 'lucide-react';
import { money, exportRows } from '../lib/util';
import BillList, { BillBadge, billState } from '../components/BillList';
import ExportMenu from '../components/ExportMenu';
import HeaderTools from '../components/HeaderTools';
import PaySupplierDialog, { type Paying } from '../components/PaySupplierDialog';
import PurchaseDialog from '../components/PurchaseDialog';
import SimpleTable from '../components/SimpleTable';

/** The Purchases side of the Expenses page: stock bought, its courier fees, and whether each bill is paid. */
export default function Purchases({ data, onSaved, toggle }: { data: SuppliersOutputType | null; onSaved: (r: SuppliersOutputType) => void; toggle: ReactNode }) {
  const [range, setRange] = useState<Range>({});
  const [adding, setAdding] = useState(false);
  const [openId, setOpenId] = useState<string | null>(null);
  const [paying, setPaying] = useState<Paying | null>(null);
  const rows = useMemo(() => (data?.purchases ?? []).filter((p) => p.items.length && inRange(p.date, range))
    .map((p) => ({ ...p, products: p.items.map((i) => `${i.quantity} × ${i.name}`).join(', '), status: billState(p) })), [data, range]);
  const open = data?.purchases.find((p) => p.id === openId);
  const sum = (k: 'total' | 'courier' | 'balance') => rows.reduce((a, p) => a + p[k], 0);

  return (
    <div>
      <PageHeader subtitle="Stock bought from suppliers, with courier fees" stats={<>
          <Stat tone="main" label={`Purchases · ${rows.length}`} value={kes(sum('total'))} />
          <Stat tone="sky" label="Courier fees" value={kes(sum('courier'))} />
          <Stat tone="blush" label="Still to pay" value={kes(sum('balance'))} />
        </>}>
        <ExportMenu label="Export" disabled={!rows.length} onExport={(f) => exportRows(rows.flatMap((p) => p.items.map((i, n) => ({ Purchase: p.number, Date: p.date, Supplier: p.supplier, SKU: i.sku, Product: i.name, Quantity: i.quantity, 'Unit Cost': i.unitCost, 'Courier Fee': n ? '' : p.courier, Total: n ? '' : p.total, Bill: n ? '' : p.bill, Paid: n ? '' : p.paid, Notes: n ? '' : p.notes }))), 'Purchases', 'purchases', f)} />
        <Button onClick={() => setAdding(true)}><Plus className="h-4 w-4 mr-2" />Add purchase</Button>
      </PageHeader>
      <HeaderTools>{toggle}<DateRange value={range} onChange={setRange} /></HeaderTools>
      <SimpleTable viewKey="purchases" rows={rows} loading={!data} searchKeys={['number', 'supplier', 'products', 'notes']} onOpen={(p) => setOpenId(p.id)}
        cols={[
          { key: 'supplier', label: 'Supplier' },
          { key: 'date', label: 'Date', render: (p) => showDate(p.date) },
          { key: 'products', label: 'Products', render: (p) => <span className="block max-w-[20rem] truncate" title={p.products}>{p.products}</span> },
          { key: 'courier', label: 'Courier fee', render: (p) => (p.courier ? money(p.courier) : '—') },
          { key: 'total', label: 'Total', render: (p) => money(p.total) },
          { key: 'status', label: 'Bill', render: (p) => <BillBadge p={p} /> },
          { key: 'number', label: 'No.' },
        ]} />
      <PurchaseDialog open={adding} names={(data?.suppliers ?? []).map((s) => s.name).sort()} onClose={() => setAdding(false)} onSaved={onSaved} />
      <Dialog open={!!open} onOpenChange={(o) => !o && setOpenId(null)}>
        <DialogContent className="max-h-[90vh] overflow-y-auto">
          <DialogHeader><DialogTitle>{open?.supplier}</DialogTitle><DialogDescription>What was bought, and its bill</DialogDescription></DialogHeader>
          {open && <BillList rows={[open]} onPay={setPaying} onSaved={onSaved} />}
        </DialogContent>
      </Dialog>
      <PaySupplierDialog paying={paying} onClose={() => setPaying(null)} onSaved={onSaved} />
    </div>
  );
}
