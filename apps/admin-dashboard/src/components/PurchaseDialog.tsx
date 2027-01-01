import { useEffect, useState } from 'react';
import { getDirectory, suppliers as suppliersApi, GetDirectoryOutputType, SuppliersOutputType } from 'zitejs/api';
import { Button } from '@project/components/ui/button';
import { Input } from '@project/components/ui/input';
import { Label } from '@project/components/ui/label';
import { Switch } from '@project/components/ui/switch';
import { DatePicker } from '@project/components/ui/date-picker';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@project/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@project/components/ui/select';
import { toDay } from '@project/components/date-range';
import { Plus, Trash2, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { money } from '../lib/util';
import { METHODS, type Method } from './PaySupplierDialog';

type Line = { productId: string; quantity: string; unitCost: string };
const blank: Line = { productId: '', quantity: '1', unitCost: '' };

/** Stock bought from a supplier. It raises the stock and leaves a bill under Suppliers until it is paid. */
export default function PurchaseDialog({ open, names, onClose, onSaved }: { open: boolean; names: string[]; onClose: () => void; onSaved: (r: SuppliersOutputType) => void }) {
  const [dir, setDir] = useState<GetDirectoryOutputType | null>(null);
  const [supplier, setSupplier] = useState('');
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [lines, setLines] = useState<Line[]>([blank]);
  const [courier, setCourier] = useState('');
  const [apart, setApart] = useState(false);
  const [paid, setPaid] = useState(false);
  const [method, setMethod] = useState<Method>('Bank Transfer');
  const [notes, setNotes] = useState('');
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    if (!open) return;
    setSupplier(''); setDate(new Date()); setLines([blank]); setCourier(''); setApart(false); setPaid(false); setNotes('');
    getDirectory({}).then(setDir).catch((e) => toast.error(e.message));
  }, [open]);

  const setLine = (i: number, patch: Partial<Line>) => setLines(lines.map((l, j) => (j === i ? { ...l, ...patch } : l)));
  const fee = Math.max(0, Number(courier) || 0);
  const goods = lines.reduce((s, l) => s + (Number(l.quantity) || 0) * (Number(l.unitCost) || 0), 0);
  const bill = goods + (apart ? 0 : fee);
  const typed = supplier.trim().toLowerCase(), known = names.some((n) => n.toLowerCase() === typed);
  const suggestions = known ? [] : names.filter((n) => n.toLowerCase().includes(typed)).slice(0, 6);
  const valid = !!typed && !!date && lines.length > 0 && lines.every((l) => l.productId && Number(l.quantity) > 0 && l.unitCost !== '' && Number(l.unitCost) >= 0);

  const submit = async () => {
    setBusy(true);
    try {
      const r = await suppliersApi({
        action: 'buy', supplier, date: toDay(date)!, notes, courier: fee, courierPaidApart: apart && fee > 0, ...(paid ? { paidBy: method } : {}),
        lines: lines.map((l) => ({ productId: l.productId, quantity: Number(l.quantity), unitCost: Number(l.unitCost) })),
      });
      toast.success(paid ? 'Purchase saved and marked as paid' : 'Purchase saved. Its bill is under Suppliers.'); onSaved(r); onClose();
    } catch (e) { toast.error((e as Error).message); } finally { setBusy(false); }
  };

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add purchase</DialogTitle>
          <DialogDescription>Stock bought from a supplier. It is added to your stock levels, and the bill waits under Suppliers until it is paid.</DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="sm:col-span-2"><Label htmlFor="pu-supplier">Supplier</Label><Input id="pu-supplier" autoComplete="off" placeholder="Pick below or type a new name" value={supplier} onChange={(e) => setSupplier(e.target.value)} />
            {suggestions.length > 0 && <div className="mt-2 flex flex-wrap gap-1.5">{suggestions.map((n) => <Button key={n} type="button" size="sm" variant="secondary" className="h-8 px-2.5 text-xs" onClick={() => setSupplier(n)}>{n}</Button>)}</div>}
            {!!typed && !known && <p className="mt-1 text-xs text-muted-foreground">New supplier: added to your list when you save.</p>}</div>
          <div><Label>Date</Label><DatePicker value={date} onChange={setDate} /></div>
        </div>
        <div className="space-y-2">
          <Label className="block">Products</Label>
          {lines.map((l, i) => (
            <div key={i} className="grid grid-cols-[1fr_1fr_auto] sm:grid-cols-[1fr_80px_110px_auto] gap-2 items-center">
              <Select value={l.productId} onValueChange={(v) => setLine(i, { productId: v, unitCost: String(dir?.products.find((p) => p.id === v)?.costPrice || '') })}>
                <SelectTrigger className="col-span-3 sm:col-span-1" aria-label="Product"><SelectValue placeholder="Product…" /></SelectTrigger>
                <SelectContent>{dir?.products.map((p) => <SelectItem key={p.id} value={p.id}>{p.sku} · {p.name} ({p.stock} in stock)</SelectItem>)}</SelectContent>
              </Select>
              <Input type="number" min={1} aria-label="Quantity" value={l.quantity} onChange={(e) => setLine(i, { quantity: e.target.value })} />
              <Input type="number" min={0} aria-label="Unit cost" placeholder="KES" value={l.unitCost} onChange={(e) => setLine(i, { unitCost: e.target.value })} />
              <Button size="icon" variant="ghost" aria-label="Remove product" title="Remove product" disabled={lines.length === 1} onClick={() => setLines(lines.filter((_, j) => j !== i))}><Trash2 className="h-4 w-4" /></Button>
            </div>
          ))}
          <div className="flex flex-wrap items-center justify-between gap-2"><Button size="sm" variant="outline" disabled={!dir} onClick={() => setLines([...lines, blank])}><Plus className="h-4 w-4 mr-1" />Add product</Button>
            <span className="text-xs text-muted-foreground">Quantity · cost of one (KES, starts from the cost price)</span></div>
        </div>
        <div className="space-y-3 rounded-xl border border-border p-3">
          <div className="flex items-center gap-3"><Label htmlFor="pu-courier" className="flex-1">Courier fee (optional)<span className="block text-xs font-normal text-muted-foreground">Counted as a cost under Courier</span></Label><Input id="pu-courier" type="number" min={0} className="w-32 text-right" placeholder="KES 0" value={courier} onChange={(e) => setCourier(e.target.value)} /></div>
          {fee > 0 && <div className="flex items-center gap-3"><Label htmlFor="pu-apart" className="flex-1">We pay the courier ourselves<span className="block text-xs font-normal text-muted-foreground">Off = the fee is on the supplier’s bill</span></Label><Switch id="pu-apart" checked={apart} onCheckedChange={setApart} /></div>}
          <div className="flex items-center gap-3"><Label htmlFor="pu-paid" className="flex-1">Supplier already paid<span className="block text-xs font-normal text-muted-foreground">{paid ? `${money(bill)} is recorded as paid` : `A bill of ${money(bill)} waits under Suppliers`}</span></Label><Switch id="pu-paid" checked={paid} onCheckedChange={setPaid} /></div>
          {paid && <Select value={method} onValueChange={(v) => setMethod(v as Method)}><SelectTrigger aria-label="Paid by"><SelectValue /></SelectTrigger><SelectContent>{METHODS.map((m) => <SelectItem key={m} value={m}>{m}</SelectItem>)}</SelectContent></Select>}
        </div>
        <div><Label htmlFor="pu-notes">Notes</Label><Input id="pu-notes" placeholder="Optional" value={notes} onChange={(e) => setNotes(e.target.value)} /></div>
        <DialogFooter className="sm:items-center">
          <span className="order-last py-2 font-semibold sm:order-none sm:mr-auto sm:py-0">Total {money(goods + fee)}{fee > 0 && ' with courier'}</span>
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button disabled={!valid || busy} onClick={submit}>{busy && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}Save purchase</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
