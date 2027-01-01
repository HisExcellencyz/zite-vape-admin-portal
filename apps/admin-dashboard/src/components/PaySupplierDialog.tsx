import { useEffect, useState } from 'react';
import { suppliers as suppliersApi, SuppliersOutputType } from 'zitejs/api';
import { Button } from '@project/components/ui/button';
import { Input } from '@project/components/ui/input';
import { Label } from '@project/components/ui/label';
import { DatePicker } from '@project/components/ui/date-picker';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@project/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@project/components/ui/select';
import { toDay } from '@project/components/date-range';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { money } from '../lib/util';

export type Supplier = SuppliersOutputType['suppliers'][0];
export type Purchase = SuppliersOutputType['purchases'][0];
export const METHODS = ['Bank Transfer', 'Mobile Money', 'Card', 'Cash'] as const;
export type Method = (typeof METHODS)[number];
/** One bill, or everything the supplier is owed. */
export type Paying = { supplierId: string; name: string; owed: number; bill?: Purchase };

export default function PaySupplierDialog({ paying, onClose, onSaved }: { paying: Paying | null; onClose: () => void; onSaved: (r: SuppliersOutputType) => void }) {
  const [amount, setAmount] = useState('');
  const [method, setMethod] = useState<Method>('Bank Transfer');
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [busy, setBusy] = useState(false);
  useEffect(() => { if (paying) { setAmount(String(paying.owed)); setDate(new Date()); } }, [paying]);
  const a = Number(amount) || 0;

  const submit = async () => {
    if (!paying) return;
    setBusy(true);
    try {
      const r = await suppliersApi({ action: 'pay', supplierId: paying.supplierId, purchaseId: paying.bill?.id, amount: a, method, date: toDay(date)! });
      toast.success('Payment saved'); onSaved(r); onClose();
    } catch (e) { toast.error((e as Error).message); } finally { setBusy(false); }
  };

  return (
    <Dialog open={!!paying} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-md">
        <DialogHeader><DialogTitle>Pay {paying?.name}</DialogTitle>
          <DialogDescription>{paying?.bill ? `Bill #${paying.bill.number}: ${money(paying.owed)} owed.` : `${money(paying?.owed ?? 0)} owed. The oldest bills are paid first.`}</DialogDescription></DialogHeader>
        <div className="grid grid-cols-2 gap-3">
          <div className="col-span-2"><Label htmlFor="ps-amount">Amount (KES)</Label>
            <div className="flex gap-2"><Input id="ps-amount" type="number" min={0} value={amount} onChange={(e) => setAmount(e.target.value)} /><Button variant="outline" onClick={() => setAmount(String(paying?.owed ?? ''))}>Full</Button></div>
            {!!paying && a > paying.owed && <p className="mt-1 text-xs text-destructive">That is more than is owed.</p>}</div>
          <div><Label>Paid by</Label><Select value={method} onValueChange={(v) => setMethod(v as Method)}><SelectTrigger aria-label="Paid by"><SelectValue /></SelectTrigger><SelectContent>{METHODS.map((m) => <SelectItem key={m} value={m}>{m}</SelectItem>)}</SelectContent></Select></div>
          <div><Label>Date</Label><DatePicker value={date} onChange={setDate} /></div>
        </div>
        <DialogFooter><Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button disabled={busy || !date || !(a > 0) || a > (paying?.owed ?? 0)} onClick={submit}>{busy && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}Save payment</Button></DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
