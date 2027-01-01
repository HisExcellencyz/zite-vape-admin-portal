import { Banknote, CirclePlay, KanbanSquare, LayoutDashboard, MapPin, Package, ReceiptText, Route, Truck, Users, Wallet } from 'lucide-react';
import type { ShellPage } from '@project/components/app-shell';

/** The menu. Related screens are tabs of one page. */
/** split = a section of the side panel: each of its tabs has its own line there. main = in the phone's bottom bar; the rest are under More. Tutorial stays last. */
export const PAGES: ShellPage[] = [
  { label: 'Dashboard', icon: LayoutDashboard, section: 'Overview', main: true, tabs: [{ to: '/', label: 'Dashboard' }] },
  { label: 'Orders', icon: KanbanSquare, section: 'Overview', main: true, tabs: [{ to: '/orders', label: 'Orders' }] },
  { label: 'Products', icon: Package, section: 'Overview', main: true, tabs: [{ to: '/products', label: 'Products' }] },
  { label: 'Finances', icon: Wallet, section: 'Finances', main: true, split: true, tabs: [
    { to: '/payments', label: 'Income', icon: Banknote },
    { to: '/expenses', label: 'Expenses', icon: ReceiptText },
  ] },
  { label: 'People', icon: Users, section: 'People', split: true, tabs: [
    { to: '/customers', label: 'Customers', icon: Users },
    { to: '/suppliers', label: 'Suppliers', icon: Truck },
    { to: '/map', label: 'Addresses', icon: MapPin },
    { to: '/routes', label: 'Route Plan', icon: Route },
  ] },
  { label: 'Tutorial', icon: CirclePlay, section: 'Help', tabs: [{ to: '/tutorial', label: 'Tutorial' }] },
];
