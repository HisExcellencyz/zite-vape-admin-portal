import { useMemo, useState } from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { useAuth, logout } from 'zitejs/auth';
import { Toaster } from '@project/components/ui/sonner';
import AppShell from '@project/components/app-shell';
import { Archive, Loader2 } from 'lucide-react';
import Pipeline from './pages/Pipeline';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import Customers from './pages/Customers';
import Payments from './pages/Payments';
import CustomerMap from './pages/CustomerMap';
import Expenses from './pages/Expenses';
import RoutePlan from './pages/RoutePlan';
import Suppliers from './pages/Suppliers';
import Tutorial from './pages/Tutorial';
import { useArchive } from './components/ArchiveButton';
import { PAGES } from './lib/pages';
import { LOGO_BADGE, LOGO_WIDE } from './lib/brand';

function Shell() {
  const { pathname } = useLocation();
  const { user } = useAuth();
  const archive = useArchive();
  const actions = useMemo(() => [{ label: archive.busy ? 'Archiving...' : 'Archive Now', icon: Archive, title: 'Copy all data to your Google Sheet. Nothing is removed from the app.', busy: archive.busy, onClick: archive.ask }], [archive.busy, archive.ask]);
  return (
    <AppShell app="G-Shock Admin" brand="G-Shock Vapes" wide={LOGO_WIDE} badge={LOGO_BADGE} panelKey="gshock-admin-panel" pages={PAGES} path={pathname} Link={Link as never}
      person={user?.firstName || user?.email || 'Team'} role="Team" email={user?.email} actions={actions} onSignOut={() => logout()}>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/orders" element={<Pipeline />} />
        <Route path="/payments" element={<Payments />} />
        <Route path="/expenses" element={<Expenses />} />
        <Route path="/products" element={<Products />} />
        <Route path="/customers" element={<Customers />} />
        <Route path="/suppliers" element={<Suppliers />} />
        <Route path="/map" element={<CustomerMap />} />
        <Route path="/routes" element={<RoutePlan />} />
        <Route path="/tutorial" element={<Tutorial />} />
      </Routes>
      {archive.dialog}
    </AppShell>
  );
}

export default function App() {
  const { user, isLoading } = useAuth();
  if (isLoading || !user)
    return <div className="min-h-screen flex items-center justify-center"><Loader2 className="h-6 w-6 animate-spin text-primary" /></div>;
  return (
    <BrowserRouter>
      <Shell />
      <Toaster />
    </BrowserRouter>
  );
}
