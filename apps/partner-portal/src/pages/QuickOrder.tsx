import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getDraft, saveOrder, GetCatalogOutputType } from 'zitejs/api';
import { SearchInput, matchesQuery } from '@project/components/search';
import { loadCatalog, clearCatalog } from '../lib/catalogCache';
import { Input } from '@project/components/ui/input';
import { Button } from '@project/components/ui/button';
import { Skeleton } from '@project/components/ui/skeleton';
import { Loader2, Minus, Plus, Save, Send } from 'lucide-react';
import { toast } from 'sonner';
import { useCart, money, orderCode } from '../lib/cart';
import { ErrorState } from './Catalog';
import DocDownload from '@project/components/documents';
import { PageHeader, PageTools, kes, useComp, PhoneFreeze } from '@project/components/app-shell';
import CategoryRibbon, { inCategory } from '@project/components/category-tree';

export default function QuickOrder() {
  const [data, setData] = useState<GetCatalogOutputType | null>(null);
  const [error, setError] = useState('');
  const [q, setQ] = useState('');
  const [cat, setCat] = useState<string | null>(null);
  const [busy, setBusy] = useState<'' | 'draft' | 'submit'>('');
  const { cart, setCart } = useCart();
  const navigate = useNavigate();
  const comp = useComp();

  useEffect(() => {
    Promise.all([loadCatalog(), getDraft({})])
      .then(([cat, draft]) => {
        setData(cat);
        if (Object.keys(cart).length === 0 && Object.keys(draft.items).length) setCart(draft.items);
      })
      .catch((e) => setError(e.message || 'Could not load products'));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const rows = useMemo(() => {
    return (data?.products ?? []).filter((p) => inCategory(p.category, cat) && matchesQuery([p.name, p.sku, p.category], q));
  }, [data, q, cat]);
  const categories = useMemo(() => [...new Set(data?.products.map((p) => p.category) ?? [])], [data]);

  const priceMap = useMemo(() => new Map(data?.products.map((p) => [p.id, p]) ?? []), [data]);
  const lines = Object.entries(cart).filter(([id]) => priceMap.has(id));
  const units = lines.reduce((s, [, n]) => s + n, 0);
  const total = lines.reduce((s, [id, n]) => s + n * priceMap.get(id)!.price, 0);
  const overStock = lines.some(([id, n]) => { const p = priceMap.get(id)!; return !p.orderable || n > p.stock; });

  const setQty = (id: string, raw: string, max: number) => {
    const n = Math.max(0, Math.min(max, Math.floor(Number(raw) || 0)));
    setCart({ ...cart, [id]: n });
  };

  const save = async (submit: boolean) => {
    setBusy(submit ? 'submit' : 'draft');
    try {
      const res = await saveOrder({ submit, items: lines.map(([productId, quantity]) => ({ productId, quantity })) });
      if (submit) {
        clearCatalog();
        setCart({});
        toast.success(`Order ${orderCode(res.orderId ?? 0)} submitted`);
        navigate('/orders');
      } else toast.success('Draft saved');
    } catch (e) {
      toast.error((e as Error).message || 'Could not save order');
    } finally {
      setBusy('');
    }
  };

  if (error) return <ErrorState message={error} />;

  return (
    <div className="flex flex-1 flex-col">
      <PageHeader subtitle="Type how many you want of each product, then submit the whole order" />
      <PageTools>
        <PhoneFreeze kind="search"><SearchInput className="w-auto min-w-[12rem] flex-1 lg:max-w-md" placeholder="Search by name, SKU or category…" value={q} onChange={setQ} /></PhoneFreeze>
        <CategoryRibbon categories={categories} selected={cat} onSelect={setCat} />
      </PageTools>
      {comp ? (
      <div className="bg-card border border-border rounded-xl overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="whitespace-nowrap">
            <tr><th className="text-left p-3">SKU</th><th className="text-left p-3">Product</th><th className="text-right p-3">Your price</th><th className="text-right p-3">RRP</th><th className="text-right p-3">Stock</th><th className="text-right p-3 w-32">Qty</th><th className="text-right p-3">Total</th></tr>
          </thead>
          <tbody>
            {!data && Array.from({ length: 6 }).map((_, i) => <tr key={i}><td colSpan={7} className="p-3"><Skeleton className="h-6" /></td></tr>)}
            {rows.map((p) => {
              const qty = cart[p.id] ?? 0;
              return (
                <tr key={p.id} className={`border-b border-border last:border-0 ${!p.orderable ? 'text-muted-foreground' : ''} ${qty ? 'bg-muted/60' : ''}`}>
                  <td className="p-3 font-mono text-xs">{p.sku}</td>
                  <td className="p-3">{p.name}</td>
                  <td className="p-3 text-right">{money(p.price)}</td><td className="p-3 text-right text-muted-foreground">{p.rrp != null ? money(p.rrp) : '—'}</td>
                  <td className="p-3 text-right">{p.stock.toLocaleString()}</td>
                  <td className="p-3 text-right">
                    {p.orderable ? (
                      <Input aria-label={`Quantity of ${p.name}`} type="number" min={0} max={p.stock} value={qty || ''} placeholder="0"
                        onChange={(e) => setQty(p.id, e.target.value, p.stock)} className="h-8 w-24 ml-auto text-right" />
                    ) : <span className="text-xs">Out of stock</span>}
                  </td>
                  <td className="p-3 text-right">{qty ? money(qty * p.price) : '—'}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      ) : (
      <div className="space-y-2">
        {!data && Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-24 rounded-xl" />)}
        {rows.map((p) => {
          const qty = cart[p.id] ?? 0;
          return (
            <div key={p.id} className={`tile rounded-xl border border-border bg-card p-3 text-sm ${qty ? 'ring-2 ring-primary' : ''}`}>
              <div className="font-semibold leading-snug">{p.name}</div>
              <div className="mt-1 flex items-end justify-between gap-2">
                <div className="min-w-0 text-xs text-muted-foreground">
                  <div className="text-sm font-bold text-foreground">{money(p.price)}</div>
                  {p.rrp != null && <div>RRP {money(p.rrp)}</div>}
                  <div>{p.orderable ? `${p.stock.toLocaleString()} in stock` : 'Out of stock'}</div>
                </div>
                {p.orderable && (
                  <div className="flex shrink-0 items-center gap-1">
                    <Button size="icon" variant="outline" className="h-10 w-10" aria-label={`One less ${p.name}`} disabled={!qty} onClick={() => setQty(p.id, String(qty - 1), p.stock)}><Minus className="h-4 w-4" /></Button>
                    <Input type="number" inputMode="numeric" min={0} max={p.stock} value={qty || ''} placeholder="0" aria-label={`Quantity of ${p.name}`} onChange={(e) => setQty(p.id, e.target.value, p.stock)} className="h-10 w-16 text-center" />
                    <Button size="icon" className="h-10 w-10" aria-label={`One more ${p.name}`} disabled={qty >= p.stock} onClick={() => setQty(p.id, String(qty + 1), p.stock)}><Plus className="h-4 w-4" /></Button>
                  </div>
                )}
              </div>
              {qty > 0 && <div className="mt-2 border-t border-border pt-2 text-right font-semibold">{qty} × {money(p.price)} = {money(qty * p.price)}</div>}
            </div>
          );
        })}
      </div>
      )}
      {data && rows.length === 0 && <ErrorState message="No products match your search." />}
      {/* The order so far: always in view at the bottom */}
      <div className="mt-auto sticky bottom-0 z-20 -mx-3 -mb-3 pt-4 lg:-mx-6 lg:-mb-6">
        <div className="order-bar flex flex-wrap items-center justify-end gap-x-4 gap-y-2 border-t border-border bg-background px-3 py-3 shadow-[0_-10px_24px_-18px_rgb(20_10_14/0.5)] lg:px-6">
          <span className="mr-auto text-sm">{lines.length} product{lines.length === 1 ? '' : 's'} · {units.toLocaleString()} units</span>
          <span className="text-lg font-bold">Total {kes(total)}</span>
          <div className="grid w-full grid-cols-[auto_1fr_1fr] gap-2 max-[359px]:[&_button]:px-2 sm:flex sm:w-auto">
            <DocDownload variant="outline" disabled={units === 0} doc={() => ({
              kind: 'Quote', number: `Q-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}`, date: new Date(), customer: { name: data?.companyName ?? '' },
              lines: lines.filter(([, n]) => n > 0).map(([id, n]) => { const p = priceMap.get(id)!; return { sku: p.sku, name: p.name, quantity: n, unitPrice: p.price }; }),
            })} />
            <Button variant="outline" disabled={!!busy} onClick={() => save(false)}>
              {busy === 'draft' ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}Save draft
            </Button>
            <Button disabled={!!busy || lines.length === 0 || overStock} onClick={() => save(true)}>
              {busy === 'submit' ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}Submit
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
