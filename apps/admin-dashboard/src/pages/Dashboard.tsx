import { useCallback, useEffect, useMemo, useState } from 'react';
import { getDashboard, GetDashboardOutputType } from 'zitejs/api';
import { Skeleton } from '@project/components/ui/skeleton';
import DateRange, { Range, toDay } from '@project/components/date-range';
import { PageHeader, PageTools, StatRow, Stat, StatSkeletons, compact, kes } from '@project/components/app-shell';
import { Bar, BarChart, LabelList, Legend, Line, ComposedChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { ArrowUpDown } from 'lucide-react';
import { toast } from 'sonner';
import { money } from '../lib/util';
import ExportMenu, { saveSheets, type Fmt } from '@project/components/export';

const tip = { contentStyle: { background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8, fontSize: 12 }, cursor: { fill: 'hsl(var(--primary) / 0.08)' }, formatter: (v: unknown) => money(Number(v)) };
const monthName = (m: string) => new Date(m + '-01T12:00:00').toLocaleDateString('en-GB', { month: 'short', year: '2-digit' });

type Month = GetDashboardOutputType['monthly'][0];
const COLS: { key: keyof Month; label: string }[] = [
  { key: 'month', label: 'Month' }, { key: 'orders', label: 'Orders' }, { key: 'revenue', label: 'Sales' }, { key: 'cogs', label: 'Cost of goods' },
  { key: 'grossProfit', label: 'Gross profit' }, { key: 'expenses', label: 'Expenses' }, { key: 'netProfit', label: 'Net profit' }, { key: 'collected', label: 'Collected' },
];

/** Every month's figures, with the change in net profit on the month before. Click a heading to sort. */
function MonthTable({ months }: { months: Month[] }) {
  const [sort, setSort] = useState<{ key: keyof Month | 'change'; dir: 1 | -1 }>({ key: 'month', dir: -1 });
  const rows = useMemo(() => {
    const all = months.map((m, i) => ({ ...m, change: i && months[i - 1].netProfit ? ((m.netProfit - months[i - 1].netProfit) / Math.abs(months[i - 1].netProfit)) * 100 : null }));
    return all.sort((a, b) => { const x = a[sort.key], y = b[sort.key]; if (x == null) return 1; if (y == null) return -1; return (x > y ? 1 : x < y ? -1 : 0) * sort.dir; });
  }, [months, sort]);
  const head = (key: keyof Month | 'change', label: string) => (
    <th key={key} className={`whitespace-nowrap p-3 ${key === 'month' ? 'text-left' : 'text-right'}`}>
      <button className="inline-flex items-center gap-1" onClick={() => setSort({ key, dir: sort.key === key && sort.dir === -1 ? 1 : -1 })}>{label}<ArrowUpDown className={`h-3 w-3 ${sort.key === key ? '' : 'opacity-40'}`} /></button>
    </th>
  );
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card">
      <h2 className="section-title px-4 pt-4 text-sm font-semibold">Month by month</h2>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr>{COLS.map((c) => head(c.key, c.label))}{head('change', 'Net profit change')}</tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.month} className="border-t border-border">
                {COLS.map((c) => <td key={c.key} className={`whitespace-nowrap p-3 ${c.key === 'month' ? 'font-medium' : 'text-right'}`}>{c.key === 'month' ? monthName(r.month) : c.key === 'orders' ? r.orders : kes(Number(r[c.key]))}</td>)}
                <td className={`p-3 text-right font-semibold ${r.change == null ? 'text-muted-foreground' : r.change >= 0 ? 'text-good' : 'text-destructive'}`}>{r.change == null ? '—' : `${r.change >= 0 ? '+' : ''}${r.change.toFixed(1)}%`}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const [range, setRange] = useState<Range>(() => { const d = new Date(); d.setFullYear(d.getFullYear() - 1); return { from: d, to: new Date() }; });
  const [data, setData] = useState<GetDashboardOutputType | null>(null);
  const load = useCallback(() => { setData(null); getDashboard({ from: toDay(range.from), to: toDay(range.to) }).then(setData).catch((e) => toast.error(e.message)); }, [range]);
  useEffect(() => { load(); }, [load]);

  const t = data?.totals;
  const monthly = useMemo(() => (data?.monthly ?? []).map((m) => ({ ...m, name: monthName(m.month) })), [data]);
  const doExport = (fmt: Fmt) => data && t && saveSheets('dashboard', [
    { name: 'Month by month', rows: data.monthly.map((m, i) => { const was = i ? data.monthly[i - 1].netProfit : 0; return { ...Object.fromEntries(COLS.map((c) => [c.label, m[c.key]])), 'Net profit change %': was ? Math.round(((m.netProfit - was) / Math.abs(was)) * 1000) / 10 : null }; }) },
    { name: 'Totals', rows: [['From', toDay(range.from)], ['To', toDay(range.to)], ['Orders', t.orders], ['Sales', t.revenue], ['Cost of goods', t.cogs], ['Gross profit', t.grossProfit], ['Expenses', t.expenses], ['Net profit', t.netProfit], ['Collected', t.collected], ['Not yet collected', Math.max(0, t.revenue - t.collected)]].map(([Figure, Value]) => ({ Figure, Value })) },
    { name: 'Top products', rows: data.topProducts.map((p) => ({ Product: p.name, Quantity: p.qty, Sales: p.revenue, Profit: p.profit })) },
    { name: 'Expenses by category', rows: data.expenseByCategory.map((e) => ({ Category: e.category, Amount: e.amount })) },
  ], fmt);
  return (
    <div>
      <PageHeader subtitle="Sales, costs and profit for the dates you choose"><ExportMenu disabled={!data?.monthly.length} onExport={doExport} /></PageHeader>
      <PageTools><DateRange value={range} onChange={setRange} /></PageTools>
      <StatRow>
        {t ? (<>
          <Stat wide tone={t.netProfit >= 0 ? 'main' : 'rose'} label={t.netProfit >= 0 ? 'Net profit' : 'Net loss'} value={kes(t.netProfit)} />
          <Stat tone="sky" label={`Sales · ${t.orders} orders`} value={kes(t.revenue)} />
          <Stat tone="mango" label="Cost of goods" value={kes(t.cogs)} />
          <Stat tone="mint" label={`Gross profit · ${t.grossMargin.toFixed(1)}%`} value={kes(t.grossProfit)} />
          <Stat tone="blush" label="Expenses" value={kes(t.expenses)} />
          <Stat tone="gold" label="Collected" value={kes(t.collected)} />
          <Stat tone="lilac" label="Not yet collected" value={kes(Math.max(0, t.revenue - t.collected))} />
        </>) : <StatSkeletons n={7} />}
      </StatRow>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="xl:col-span-2 min-w-0 bg-card border border-border rounded-xl p-4">
          <h2 className="section-title text-sm font-semibold mb-3">Monthly profit and loss</h2>
          {!data ? <Skeleton className="h-72" /> : monthly.length === 0 ? <div className="h-72 flex items-center justify-center text-sm text-muted-foreground">No sales or expenses between these dates.</div> : (
            <ResponsiveContainer width="100%" height={300}>
              <ComposedChart data={monthly} margin={{ left: -8, right: 4 }}>
                <XAxis dataKey="name" fontSize={11} stroke="hsl(var(--muted-foreground))" />
                <YAxis fontSize={11} stroke="hsl(var(--muted-foreground))" tickFormatter={compact} />
                <Tooltip {...tip} />
                <Legend wrapperStyle={{ fontSize: 12 }} formatter={(v) => <span style={{ color: 'hsl(var(--foreground))' }}>{v}</span>} />
                <Bar dataKey="revenue" name="Sales" fill="hsl(var(--chart-3))" radius={[4, 4, 0, 0]} />
                <Bar dataKey="cogs" name="Cost of goods" fill="hsl(var(--chart-2))" radius={[4, 4, 0, 0]} />
                <Bar dataKey="expenses" name="Expenses" fill="hsl(var(--chart-1))" radius={[4, 4, 0, 0]} />
                <Line dataKey="netProfit" name="Net profit" stroke="hsl(var(--chart-4))" strokeWidth={2.5} dot />
              </ComposedChart>
            </ResponsiveContainer>
          )}
        </div>
        <div className="min-w-0 bg-card border border-border rounded-xl p-4 space-y-5">
          <div>
            <h2 className="section-title text-sm font-semibold mb-2">Top products</h2>
            {!data ? <Skeleton className="h-28" /> : data.topProducts.length === 0 ? <p className="text-sm text-muted-foreground">No sales yet.</p> : data.topProducts.map((p) => (
              <div key={p.name} className="flex justify-between text-sm py-1.5 border-b border-border last:border-0">
                <span className="truncate mr-2">{p.name} <span className="text-muted-foreground">×{p.qty}</span></span>
                <span className="text-right whitespace-nowrap font-medium">{kes(p.revenue)}<span className="block text-xs font-normal text-muted-foreground">profit {kes(p.profit)}</span></span>
              </div>
            ))}
          </div>
          <div>
            <h2 className="section-title text-sm font-semibold mb-2">Expenses by category</h2>
            {!data ? <Skeleton className="h-28" /> : data.expenseByCategory.length === 0 ? <p className="text-sm text-muted-foreground">No expenses recorded.</p> : (
              <ResponsiveContainer width="100%" height={Math.max(80, data.expenseByCategory.length * 32)}>
                <BarChart data={data.expenseByCategory} layout="vertical" margin={{ left: 0, right: 48 }}>
                  <XAxis type="number" hide /><YAxis type="category" dataKey="category" fontSize={11} width={72} stroke="hsl(var(--muted-foreground))" />
                  <Tooltip {...tip} />
                  <Bar dataKey="amount" name="Amount" fill="hsl(var(--chart-1))" radius={[0, 4, 4, 0]}><LabelList dataKey="amount" position="right" fontSize={11} fill="hsl(var(--foreground))" formatter={compact} /></Bar>
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>
      </div>
      {!!data?.monthly.length && <div className="mt-4"><MonthTable months={data.monthly} /></div>}
    </div>
  );
}
