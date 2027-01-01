import { CirclePlay, KanbanSquare, LayoutDashboard, Package, Users, Wallet } from 'lucide-react';
import type { ShellPage } from '@project/components/app-shell';

/** The menu. Related screens are tabs of one page. main = in the phone's bottom bar; the rest are under More. Tutorial stays last. */
export const PAGES: ShellPage[] = [
  { label: 'Dashboard', icon: LayoutDashboard, section: 'Overview', main: true, tabs: [{ to: '/', label: 'Dashboard' }] },
  { label: 'Orders', icon: KanbanSquare, section: 'Overview', main: true, tabs: [{ to: '/orders', label: 'Orders' }] },
  { label: 'Money', icon: Wallet, section: 'Business', main: true, tabs: [
    { to: '/payments', label: 'Payments' },
    { to: '/expenses', label: 'Expenses' },
  ] },
  { label: 'Products', icon: Package, section: 'Business', main: true, tabs: [{ to: '/products', label: 'Products' }] },
  { label: 'Customers', icon: Users, section: 'Business', tabs: [
    { to: '/customers', label: 'All Customers' },
    { to: '/map', label: 'Addresses' },
    { to: '/routes', label: 'Route Plan' },
  ] },
  { label: 'Tutorial', icon: CirclePlay, section: 'Help', tabs: [{ to: '/tutorial', label: 'Tutorial' }] },
];
