import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { useSearchParams } from 'react-router-dom';
import { expenses as expensesApi, suppliers as suppliersApi, ExpensesOutputType, SuppliersOutputType } from 'zitejs/api';
import { Button } from '@project/components/ui/button';
import DateRange, { Range, inRange } from '@project/components/date-range';
import { Plus, ReceiptText, Truck } from 'lucide-react';
import { toast } from 'sonner';
import { money, exportRows, pick, num, isoDate } from '../lib/util';
import SimpleTable from '../components/SimpleTable';
import ExportMenu from '../components/ExportMenu';
import ImportButton from '../components/ImportButton';
import ExpenseDialog from '../components/ExpenseDialog';
import { showDate } from '@project/components/lib/dates';
import { PageHeader, Stat, kes } from '@project/components/app-shell';
import HeaderTools from '../components/HeaderTools';
import Purchases from './Purchases';

type Exp = ExpensesOutputType['expenses'][0];

/** Running costs, or the stock bought from suppliers. */
export default function Expenses() {
  const [params, setParams] = useSearchParams();
  const buying = params.get('view') === 'purchases';
  const [data, setData] = useState<SuppliersOutputType | null>(null);
  useEffect(() => { suppliersApi({ action: 'list' }).then(setData).catch((e) => toast.error(e.message)); }, []);
  const toggle = (
    <div className="flex gap-2" role="group" aria-label="Show">
      <Button size="sm" className="h-10" aria-pressed={!buying} variant={buying ? 'outline' : 'default'} onClick={() => setParams({})}><ReceiptText className="h-4 w-4 mr-2" />Expenses</Button>
      <Button size="sm" className="h-10" aria-pressed={buying} variant={buying ? 'default' : 'outline'} onClick={() => setParams({ view: 'purchases' })}><Truck className="h-4 w-4 mr-2" />Purchases</Button>
    </div>
  );
  return buying ? <Purchases key="buy" data={data} onSaved={setData} toggle={toggle} /> : <ExpenseList key="list" toggle={toggle} purchases={data?.purchases ?? []} />;
}

function ExpenseList({ toggle, purchases }: { toggle: ReactNode; purchases: SuppliersOutputType['purchases'] }) {
  const [exp, setExp] = useState<Exp[] | null>(null);
  const [edit, setEdit] = useState<Exp | 'new' | null>(null);
  const [range, setRange] = useState<Range>({});
  const load = useCallback(() => expensesApi({ action: 'list' }).then((r) => setExp(r.expenses)).catch((e) => toast.error(e.message)), []);
  useEffect(() => { load(); }, [load]);
  const rows = useMemo(() => (exp ?? []).filter((e) => inRange(e.date, range)), [exp, range]);
  const courier = purchases.filter((p) => inRange(p.date, range)).reduce((a, p) => a + p.courier, 0);

  const doImport = async (data: Record<string, unknown>[]) => {
    const list = data.map((r) => ({
      description: String(pick(r, 'description', 'expense')), amount: num(pick(r, 'amount')),
      date: isoDate(pick(r, 'date', 'expense date')), category: String(pick(r, 'category') || 'Other'), notes: String(pick(r, 'notes')),
    })).filter((e) => e.description && e.amount > 0);
    if (!list.length) throw new Error('No rows with a Description and Amount were found');
    const r = await expensesApi({ action: 'import', rows: list });
    setExp(r.expenses);
    toast.success(`Imported ${list.length} expenses`);
  };

  return (
    <div>
      <PageHeader subtitle="Rent, salaries, transport and other costs" stats={<>
          <Stat tone="main" label={`Total · ${rows.length} expenses`} value={kes(rows.reduce((s, e) => s + e.amount, 0))} />
          <Stat tone="blush" label="Largest expense" value={kes(Math.max(0, ...rows.map((e) => e.amount)))} />
          <Stat tone="sky" label="Courier fees on purchases" value={kes(courier)} />
        </>}>
        <ImportButton label="Import" templateName="expenses" onRows={doImport}
          columns={['Description', 'Amount', 'Date', 'Category', 'Notes']}
          hint="Category: Rent, Salaries, Transport, Utilities, Marketing or Other."
          sampleRows={[{ Description: 'October shop rent', Amount: 45000, Date: '2026-10-01', Category: 'Rent', Notes: '' }]} />
        <ExportMenu label="Export" disabled={!rows.length} onExport={(f) => exportRows(rows.map((e) => ({ Description: e.description, Amount: e.amount, Date: e.date, Category: e.category, Notes: e.notes })), 'Expenses', 'expenses', f)} />
        <Button onClick={() => setEdit('new')}><Plus className="h-4 w-4 mr-2" />Add expense</Button>
      </PageHeader>
      <HeaderTools>{toggle}<DateRange value={range} onChange={setRange} /></HeaderTools>
      <SimpleTable viewKey="expenses" rows={rows} loading={!exp} searchKeys={['description', 'category', 'notes']} onEdit={(e) => setEdit(e)}
        onDelete={async (e) => { setExp((x) => x?.filter((y) => y.id !== e.id) ?? null); try { await expensesApi({ action: 'delete', id: e.id }); toast.success('Deleted'); } catch { toast.error('Delete failed'); load(); } }}
        cols={[
          { key: 'description', label: 'Description' },
          { key: 'date', label: 'Date', render: (e) => showDate(e.date) },
          { key: 'category', label: 'Category' },
          { key: 'amount', label: 'Amount', render: (e) => money(e.amount) },
          { key: 'notes', label: 'Notes' },
        ]} />
      <ExpenseDialog initial={edit} onClose={() => setEdit(null)} onSaved={load} />
    </div>
  );
}
