import { useEffect, useMemo, useState } from 'react';
import DateRange, { Range, inRange } from '@project/components/date-range';
import { PageHeader, PageTools, Stat, StatSkeletons, kes, useComp } from '@project/components/app-shell';
import { getMyOrders, GetMyOrdersOutputType } from 'zitejs/api';
import { Skeleton } from '@project/components/ui/skeleton';
import { Badge } from '@project/components/ui/badge';
import { ArrowUpDown, ChevronRight } from 'lucide-react';
import { money, orderCode } from '../lib/cart';
import { showDate } from '@project/components/lib/dates';
import { ErrorState } from './Catalog';
import OrderDetail from '../components/OrderDetail';

type Order = GetMyOrdersOutputType['orders'][0];
type Key = 'orderId' | 'datePlaced' | 'status' | 'total' | 'paid' | 'balance' | 'paymentStatus' | 'tracking';
const COLS: [Key, string][] = [['orderId', 'Order'], ['datePlaced', 'Placed'], ['status', 'Status'], ['total', 'Total'], ['paid', 'Paid'], ['balance', 'Balance'], ['paymentStatus', 'Payment'], ['tracking', 'Tracking']];
const day = (d: string | null) => showDate(d) || '—';

export default function MyOrders() {
  const [data, setData] = useState<GetMyOrdersOutputType | null>(null);
  const [error, setError] = useState('');
  const [selected, setSelected] = useState<Order | null>(null);
  const [range, setRange] = useState<Range>({});
  const [sort, setSort] = useState<{ key: Key; dir: 1 | -1 }>({ key: 'orderId', dir: -1 });
  const comp = useComp();
  const orders = useMemo(() => (data?.orders ?? []).filter((o) => inRange(o.datePlaced, range))
    .sort((a, b) => { const x = a[sort.key] ?? '', y = b[sort.key] ?? ''; return (x > y ? 1 : x < y ? -1 : 0) * sort.dir; }), [data, range, sort]);

  useEffect(() => {
    getMyOrders({}).then(setData).catch((e) => setError(e.message || 'Could not load orders'));
  }, []);

  if (error) return <ErrorState message={error} />;

  return (
    <div>
      <PageHeader subtitle="Your orders, payments and balances" stats={data ? (<>
        <Stat tone="main" label="Balance to pay" value={kes(data.totals.pending)} />
        <Stat tone="mint" label="Paid so far" value={kes(data.totals.deposits)} />
        <Stat tone="sky" label="Open orders" value={String(data.totals.open)} />
      </>) : <StatSkeletons n={3} />} />
      <PageTools><DateRange value={range} onChange={setRange} /></PageTools>
      {comp ? (
        <div className="bg-card border border-border rounded-xl overflow-auto max-h-[70vh]">
          <table className="w-full text-sm">
            <thead className="sticky top-0 z-10">
              <tr>{COLS.map(([key, label]) => (
                <th key={key} className="text-left p-3 whitespace-nowrap">
                  <button className="inline-flex items-center gap-1" onClick={() => setSort({ key, dir: sort.key === key && sort.dir === -1 ? 1 : -1 })}>{label}<ArrowUpDown className={`h-3 w-3 ${sort.key === key ? '' : 'opacity-40'}`} /></button>
                </th>
              ))}</tr>
            </thead>
            <tbody>
              {!data && Array.from({ length: 4 }).map((_, i) => <tr key={i}><td colSpan={8} className="p-3"><Skeleton className="h-6" /></td></tr>)}
              {orders.map((o) => (
                <tr key={o.id} onClick={() => setSelected(o)} className="border-t border-border cursor-pointer">
                  <td className="p-3 font-semibold">{orderCode(o.orderId)}</td>
                  <td className="p-3 whitespace-nowrap">{day(o.datePlaced)}</td>
                  <td className="p-3"><Badge variant="outline">{o.status}</Badge></td>
                  <td className="p-3">{money(o.total)}</td>
                  <td className="p-3">{money(o.paid)}</td>
                  <td className="p-3">{money(o.balance)}</td>
                  <td className="p-3">{o.paymentStatus}</td>
                  <td className="p-3">{o.tracking || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="space-y-2">
          {!data && Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-24 rounded-xl" />)}
          {orders.map((o) => (
            <button key={o.id} onClick={() => setSelected(o)} className="tile flex w-full items-center gap-3 rounded-xl border border-border bg-card p-3 text-left text-sm">
              <span className="min-w-0 flex-1 space-y-1">
                <span className="flex items-center justify-between gap-2"><span className="font-bold">{orderCode(o.orderId)}</span><Badge variant="outline">{o.status}</Badge></span>
                <span className="flex justify-between gap-2"><span>{day(o.datePlaced)}</span><span className="font-semibold">{money(o.total)}</span></span>
                <span className="flex justify-between gap-2 text-xs"><span>{o.paymentStatus}</span><span>{o.balance > 0 ? `Balance ${money(o.balance)}` : 'Nothing to pay'}</span></span>
              </span>
              <ChevronRight className="h-5 w-5 shrink-0" />
            </button>
          ))}
        </div>
      )}
      {data && orders.length === 0 && <div className="mt-2 rounded-xl border border-border bg-card p-8 text-center text-muted-foreground">{data.orders.length ? 'No orders between these dates.' : 'No orders yet.'}</div>}
      {data && <OrderDetail order={selected} company={data.company} onClose={() => setSelected(null)} />}
    </div>
  );
}
