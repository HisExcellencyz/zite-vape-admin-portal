import { useState } from 'react';
import { suppliers as suppliersApi, SuppliersOutputType } from 'zitejs/api';
import { Badge } from '@project/components/ui/badge';
import { Button } from '@project/components/ui/button';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@project/components/ui/alert-dialog';
import { showDate } from '@project/components/lib/dates';
import { Trash2, Undo2 } from 'lucide-react';
import { toast } from 'sonner';
import { money } from '../lib/util';
import type { Paying, Purchase } from './PaySupplierDialog';

export const billState = (p: Purchase) => (p.balance > 0 ? (p.paid > 0 ? 'Part paid' : 'Unpaid') : 'Paid');
const TONE: Record<string, string> = { Unpaid: 'bg-destructive text-destructive-foreground', 'Part paid': 'bg-amber-400 text-black', Paid: 'bg-primary text-primary-foreground' };
export const BillBadge = ({ p }: { p: Purchase }) => <Badge className={TONE[billState(p)]}>{billState(p)}</Badge>;
type Ask = { title: string; text: string; button: string; done: string; run: () => Promise<SuppliersOutputType> };

/** Purchases with their products, bill and payments, and the buttons to pay, undo or delete. */
export default function BillList({ rows, onPay, onSaved, showSupplier }: { rows: Purchase[]; onPay: (p: Paying) => void; onSaved: (r: SuppliersOutputType) => void; showSupplier?: boolean }) {
  const [ask, setAsk] = useState<Ask | null>(null);
  const go = async () => {
    if (!ask) return;
    try { onSaved(await ask.run()); toast.success(ask.done); } catch (e) { toast.error((e as Error).message); }
  };
  if (!rows.length) return <p className="text-sm text-muted-foreground">No bills yet. The next purchase from this supplier adds one.</p>;
  return (
    <div className="divide-y divide-border rounded-xl border border-border">
      {rows.map((p) => (
        <div key={p.id} className="space-y-2 p-3 text-sm">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0"><p className="font-semibold">{p.items.length ? 'Purchase' : 'Bill'} #{p.number} <BillBadge p={p} /></p>
              <p className="text-xs text-muted-foreground">{showSupplier && `${p.supplier} · `}{showDate(p.date)}</p></div>
            <div className="shrink-0 text-right"><p className="font-semibold">{money(p.bill)}</p>{p.paid > 0 && p.balance > 0 && <p className="text-xs text-muted-foreground">{money(p.balance)} left</p>}</div>
          </div>
          {(p.items.length > 0 || p.courier > 0) && (
            <div className="space-y-0.5 text-xs">
              {p.items.map((i, k) => <p key={k} className="flex justify-between gap-3"><span className="min-w-0 truncate">{i.quantity} × {i.name}</span><span>{money(i.quantity * i.unitCost)}</span></p>)}
              {p.courier > 0 && <p className="flex justify-between gap-3"><span>Courier fee{p.bill < p.total && ' (paid to the courier, not on this bill)'}</span><span>{money(p.courier)}</span></p>}
            </div>
          )}
          {p.notes && <p className="text-xs">{p.notes}</p>}
          {p.payments.map((x, k) => <p key={k} className="text-xs text-muted-foreground">Paid {money(x.amount)} · {x.method} · {showDate(x.date)}</p>)}
          <div className="flex flex-wrap gap-1">
            {p.balance > 0 && <Button size="sm" variant="outline" onClick={() => onPay({ supplierId: p.supplierId, name: p.supplier, owed: p.balance, bill: p })}>Pay this bill</Button>}
            {p.payments.length > 0 && <Button size="sm" variant="ghost" onClick={() => setAsk({ title: 'Undo the last payment?', text: `${money(p.payments[p.payments.length - 1].amount)} goes back to being owed on #${p.number}.`, button: 'Undo payment', done: 'Payment undone', run: () => suppliersApi({ action: 'undoPayment', id: p.id }) })}><Undo2 className="h-4 w-4 mr-1.5" />Undo payment</Button>}
            {!p.paid && <Button size="sm" variant="ghost" className="text-destructive" onClick={() => setAsk({ title: `Delete #${p.number}?`, text: p.items.length ? 'The bill is removed and the quantities are taken back out of stock.' : 'This bill will no longer be owed.', button: 'Delete', done: 'Deleted', run: () => suppliersApi({ action: 'deletePurchase', id: p.id }) })}><Trash2 className="h-4 w-4 mr-1.5" />Delete</Button>}
          </div>
        </div>
      ))}
      <AlertDialog open={!!ask} onOpenChange={(o) => !o && setAsk(null)}>
        <AlertDialogContent>
          <AlertDialogHeader><AlertDialogTitle>{ask?.title}</AlertDialogTitle><AlertDialogDescription>{ask?.text}</AlertDialogDescription></AlertDialogHeader>
          <AlertDialogFooter><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction onClick={go}>{ask?.button}</AlertDialogAction></AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
