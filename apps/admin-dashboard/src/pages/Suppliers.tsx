import { useCallback, useEffect, useState } from 'react';
import { suppliers as suppliersApi, SuppliersOutputType } from 'zitejs/api';
import { Button } from '@project/components/ui/button';
import { Input } from '@project/components/ui/input';
import { Label } from '@project/components/ui/label';
import { Textarea } from '@project/components/ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@project/components/ui/dialog';
import { toDay } from '@project/components/date-range';
import { PageHeader, Stat, kes } from '@project/components/app-shell';
import { showDate } from '@project/components/lib/dates';
import { HandCoins, Plus } from 'lucide-react';
import { toast } from 'sonner';
import { money, exportRows } from '../lib/util';
import BillList from '../components/BillList';
import ExportMenu from '../components/ExportMenu';
import PaySupplierDialog, { type Paying, type Supplier } from '../components/PaySupplierDialog';
import SimpleTable from '../components/SimpleTable';

const EMPTY = { name: '', phone: '', notes: '' };

/** Who the stock is bought from and what each is owed. Purchases add their bills here by themselves. */
export default function Suppliers() {
  const [data, setData] = useState<SuppliersOutputType | null>(null);
  const [edit, setEdit] = useState<Supplier | 'new' | null>(null);
  const [f, setF] = useState(EMPTY);
  const [openId, setOpenId] = useState<string | null>(null);
  const [paying, setPaying] = useState<Paying | null>(null);
  const [bill, setBill] = useState({ open: false, amount: '', notes: '' });
  const [busy, setBusy] = useState(false);
  const load = useCallback(() => suppliersApi({ action: 'list' }).then(setData).catch((e) => toast.error(e.message)), []);
  useEffect(() => { load(); }, [load]);
  useEffect(() => { if (edit) setF(edit === 'new' ? EMPTY : { name: edit.name, phone: edit.phone, notes: edit.notes }); }, [edit]);
  useEffect(() => { setBill({ open: false, amount: '', notes: '' }); }, [openId]);

  const rows = data?.suppliers ?? [];
  const open = rows.find((s) => s.id === openId);
  const run = async (input: Parameters<typeof suppliersApi>[0], done: string) => {
    setBusy(true);
    try { setData(await suppliersApi(input)); toast.success(done); return true; } catch (e) { toast.error((e as Error).message); load(); return false; } finally { setBusy(false); }
  };
  const payAll = (s: Supplier) => setPaying({ supplierId: s.id, name: s.name, owed: s.owed });

  return (
    <div>
      <PageHeader subtitle="Each purchase adds its own bill here until it is paid" stats={<>
          <Stat tone="main" label="Owed to suppliers" value={kes(rows.reduce((a, s) => a + s.owed, 0))} />
          <Stat tone="blush" label="Unpaid bills" value={String(rows.reduce((a, s) => a + s.unpaid, 0))} />
          <Stat tone="sky" label="Suppliers" value={String(rows.length)} />
        </>}>
        <ExportMenu label="Export" disabled={!rows.length} onExport={(x) => exportRows(rows.map((s) => ({ Supplier: s.name, Phone: s.phone, Owed: s.owed, 'Unpaid Bills': s.unpaid, Billed: s.billed, Paid: s.paid, 'Last Bill': s.last, Notes: s.notes })), 'Suppliers', 'suppliers', x)} />
        <Button onClick={() => setEdit('new')}><Plus className="h-4 w-4 mr-2" />Add supplier</Button>
      </PageHeader>
      <SimpleTable viewKey="suppliers" rows={rows} loading={!data} searchKeys={['name', 'phone', 'notes']} onOpen={(s) => setOpenId(s.id)} onEdit={(s) => setEdit(s)} onDelete={(s) => { run({ action: 'deleteSupplier', id: s.id }, 'Supplier deleted'); }}
        cols={[
          { key: 'name', label: 'Supplier' },
          { key: 'owed', label: 'Owed', render: (s) => <span className="inline-flex items-center gap-2"><b className={s.owed > 0 ? 'text-destructive' : ''}>{money(s.owed)}</b>{s.owed > 0 && <Button size="sm" variant="outline" className="h-8" aria-label={`Pay ${s.name}`} onClick={(e) => { e.stopPropagation(); payAll(s); }}><HandCoins className="h-4 w-4 mr-1.5" />Pay</Button>}</span> },
          { key: 'unpaid', label: 'Unpaid bills' },
          { key: 'billed', label: 'Billed', render: (s) => money(s.billed) },
          { key: 'paid', label: 'Paid', render: (s) => money(s.paid) },
          { key: 'last', label: 'Last bill', render: (s) => showDate(s.last) || '—' },
          { key: 'phone', label: 'Phone' },
        ]} />

      <Dialog open={!!edit} onOpenChange={(o) => !o && setEdit(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle>{edit === 'new' ? 'Add supplier' : 'Edit supplier'}</DialogTitle></DialogHeader>
          <div className="space-y-3">
            <div><Label htmlFor="su-name">Supplier name</Label><Input id="su-name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></div>
            <div><Label htmlFor="su-phone">Phone</Label><Input id="su-phone" type="tel" placeholder="Optional" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} /></div>
            <div><Label htmlFor="su-notes">Notes</Label><Textarea id="su-notes" placeholder="Optional, e.g. payment terms" value={f.notes} onChange={(e) => setF({ ...f, notes: e.target.value })} /></div>
          </div>
          <DialogFooter><Button variant="outline" onClick={() => setEdit(null)}>Cancel</Button>
            <Button disabled={busy || !f.name.trim()} onClick={async () => { if (await run({ action: 'saveSupplier', id: edit === 'new' ? undefined : edit?.id, ...f }, 'Supplier saved')) setEdit(null); }}>Save</Button></DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={!!open} onOpenChange={(o) => !o && setOpenId(null)}>
        <DialogContent className="max-w-xl max-h-[90vh] overflow-y-auto">
          {open && (<>
            <DialogHeader><DialogTitle>{open.name}</DialogTitle><DialogDescription>{[open.phone, open.notes].filter(Boolean).join(' · ') || 'Bills and payments'}</DialogDescription></DialogHeader>
            <div className="grid grid-cols-3 gap-2 text-sm">{([['Owed', open.owed], ['Billed', open.billed], ['Paid', open.paid]] as const).map(([k, v]) => <div key={k} className="rounded-lg bg-muted p-3"><p className="text-xs">{k}</p><p className="break-words font-semibold">{kes(v)}</p></div>)}</div>
            <div className="flex flex-wrap gap-2">
              <Button size="sm" disabled={open.owed <= 0} onClick={() => payAll(open)}><HandCoins className="h-4 w-4 mr-2" />Pay</Button>
              <Button size="sm" variant="outline" onClick={() => setBill({ ...bill, open: !bill.open })}><Plus className="h-4 w-4 mr-2" />Add bill</Button>
            </div>
            {bill.open && (
              <div className="space-y-2 rounded-xl border border-border p-3">
                <p className="text-sm">For a bill that did not come from a purchase.</p>
                <Input type="number" min={0} aria-label="Bill amount" placeholder="Amount (KES)" value={bill.amount} onChange={(e) => setBill({ ...bill, amount: e.target.value })} />
                <Input aria-label="Bill notes" placeholder="What it is for" value={bill.notes} onChange={(e) => setBill({ ...bill, notes: e.target.value })} />
                <Button size="sm" disabled={busy || !(Number(bill.amount) > 0)} onClick={async () => { if (await run({ action: 'addBill', supplierId: open.id, amount: Number(bill.amount), date: toDay(new Date())!, notes: bill.notes }, 'Bill added')) setBill({ open: false, amount: '', notes: '' }); }}>Save bill</Button>
              </div>
            )}
            <BillList rows={data!.purchases.filter((p) => p.supplierId === open.id)} onPay={setPaying} onSaved={setData} />
          </>)}
        </DialogContent>
      </Dialog>
      <PaySupplierDialog paying={paying} onClose={() => setPaying(null)} onSaved={setData} />
    </div>
  );
}
