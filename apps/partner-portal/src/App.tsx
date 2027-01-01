import { useEffect, useMemo, useState } from 'react';
import { getMyCompany, GetMyCompanyOutputType } from 'zitejs/api';
import { loadCatalog } from './lib/catalogCache';
import CompanySetup from './components/CompanySetup';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { useAuth, loginWithRedirect, logout } from 'zitejs/auth';
import { Toaster } from '@project/components/ui/sonner';
import AppShell from '@project/components/app-shell';
import { CirclePlay, ClipboardList, Loader2, Package, ShoppingCart } from 'lucide-react';
import Catalog from './pages/Catalog';
import QuickOrder from './pages/QuickOrder';
import MyOrders from './pages/MyOrders';
import Tutorial from './pages/Tutorial';
import { useCart } from './lib/cart';
import { LANDING_BG, LOGO_BADGE, LOGO_WIDE } from './lib/brand';
import LandingBackdrop from './components/LandingBackdrop';

const Brand = () => <span className="inline-flex rounded-2xl bg-black px-4 py-2 shadow-md"><img src={LOGO_WIDE} alt="G-Shock Vapes" className="h-16 object-contain" /></span>;

function Shell({ company }: { company: string }) {
  const { pathname } = useLocation();
  const { user } = useAuth();
  const { cart } = useCart();
  const count = Object.keys(cart).length;
  // The menu: the first three are the phone's bottom icons; the Tutorial stays last, under More.
  const pages = useMemo(() => [
    { label: 'Catalog', icon: Package, section: 'Shop', main: true, tabs: [{ to: '/', label: 'Catalog' }] },
    { label: 'Quick Order', icon: ShoppingCart, section: 'Shop', main: true, count, tabs: [{ to: '/quick-order', label: 'Quick Order' }] },
    { label: 'My Orders', icon: ClipboardList, section: 'My account', main: true, tabs: [{ to: '/orders', label: 'My Orders' }] },
    { label: 'Tutorial', icon: CirclePlay, section: 'Help', tabs: [{ to: '/tutorial', label: 'Tutorial' }] },
  ], [count]);
  return (
    <AppShell app="Partner Portal" brand="G-Shock Vapes" wide={LOGO_WIDE} badge={LOGO_BADGE} panelKey="gshock-partner-panel" pages={pages} path={pathname} Link={Link as never}
      person={company || user?.email || 'Partner'} role={user?.email || 'Partner'} email={user?.email} onSignOut={() => logout()}>
      <Routes>
        <Route path="/" element={<Catalog />} />
        <Route path="/quick-order" element={<QuickOrder />} />
        <Route path="/orders" element={<MyOrders />} />
        <Route path="/tutorial" element={<Tutorial />} />
      </Routes>
    </AppShell>
  );
}

export default function App() {
  const { user, isLoading } = useAuth();
  const [company, setCompany] = useState<GetMyCompanyOutputType['company'] | undefined>(undefined);
  const loadCompany = () => getMyCompany({}).then((r) => setCompany(r.company)).catch(() => setCompany(null));
  useEffect(() => {
    if (!isLoading && !user) loginWithRedirect();
    if (user) { loadCompany(); loadCatalog().catch(() => {}); }
  }, [isLoading, user]);

  if (isLoading || !user || company === undefined)
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-6">
        <LandingBackdrop src={LANDING_BG} position="18% center" />
        <Brand />
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
      </div>
    );

  if (!company)
    return (
      <div className="landing min-h-screen px-4 py-10">
        <LandingBackdrop src={LANDING_BG} position="18% center" />
        <div className="mb-6 flex justify-center"><Brand /></div>
        <CompanySetup email={user.email} onDone={loadCompany} />
        <Toaster />
      </div>
    );

  return (
    <BrowserRouter>
      <Shell company={company.name} />
      <Toaster />
    </BrowserRouter>
  );
}
