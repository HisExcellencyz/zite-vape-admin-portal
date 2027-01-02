// The frame shared by the Admin Dashboard and the Partner Portal: a side panel on computers, a top bar and
// bottom icons on phones, and a frozen header that names the open page and tab.
import { createContext, useContext, useEffect, useRef, useState, type ComponentType, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { CirclePlay, Loader2, LogOut, Menu, Moon, PanelLeftClose, PanelLeftOpen, Sun } from 'lucide-react';
import { cn } from '../lib/utils';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '../ui/dropdown-menu';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '../ui/sheet';
import { Skeleton } from '../ui/skeleton';
import './shell.css';

type Icon = ComponentType<{ className?: string }>;
export type ShellTab = { to: string; label: string; icon?: Icon };
/** split = a section of the side panel: each of its tabs has its own line there. main = in the phone's bottom bar; the other pages are under More. The Tutorial page stays last. */
export type ShellPage = { label: string; icon: Icon; section: string; main?: boolean; split?: boolean; tabs: ShellTab[]; count?: number };
/** One line of the side panel: a page, or one tab of a split page. `page` gives it its colour. */
const menuItems = (p: ShellPage) => (p.split
  ? p.tabs.map((t) => ({ label: t.label, icon: t.icon ?? p.icon, page: p.label, tabs: [t], count: undefined as number | undefined }))
  : [{ label: p.label, icon: p.icon, page: p.label, tabs: p.tabs, count: p.count }]);
/** A button of the side panel that is not a page, such as Archive. On phones it is under More. */
export type ShellAction = { label: string; icon: Icon; title?: string; busy?: boolean; onClick: () => void };
type LinkType = ComponentType<Record<string, unknown> & { to: string; children?: ReactNode }>;

// ---------- Light and dark ----------

const THEME = 'theme';
const startDark = () => (typeof localStorage === 'undefined' ? true : (localStorage.getItem(THEME) ?? 'dark') === 'dark');
if (typeof document !== 'undefined') document.documentElement.classList.toggle('dark', startDark());

function useTheme() {
  const [dark, setDark] = useState(startDark);
  const toggle = () => {
    document.documentElement.classList.toggle('dark', !dark);
    localStorage.setItem(THEME, dark ? 'light' : 'dark');
    setDark(!dark);
  };
  return { dark, toggle };
}

// ---------- Side panel: open or collapsed ----------

const NARROW = '(max-width: 1023px)';
const saved = (key: string) => (typeof localStorage === 'undefined' ? null : localStorage.getItem(key));

/** Remembered between visits. In a narrow window it starts collapsed and is remembered separately. */
function usePanel(key: string) {
  const [narrow, setNarrow] = useState(() => typeof window !== 'undefined' && window.matchMedia(NARROW).matches);
  const [wideClosed, setWideClosed] = useState(() => saved(key) === 'collapsed');
  const [narrowOpen, setNarrowOpen] = useState(() => saved(key + '-narrow') === 'open');
  useEffect(() => {
    const m = window.matchMedia(NARROW), on = () => setNarrow(m.matches);
    on(); m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, []);
  const collapsed = narrow ? !narrowOpen : wideClosed;
  const toggle = () => {
    localStorage.setItem(narrow ? key + '-narrow' : key, collapsed ? 'open' : 'collapsed');
    if (narrow) setNarrowOpen(collapsed); else setWideClosed(!collapsed);
  };
  return { collapsed, toggle };
}

// ---------- Frozen header ----------

/** Computers: 1024 px or wider, or a narrower window used with a mouse. The same rule as .comp-only in shell.css. */
const COMP = '(min-width: 1024px), (min-width: 500px) and (hover: hover) and (pointer: fine)';
const isComp = () => typeof window !== 'undefined' && window.matchMedia(COMP).matches;
type Slot = HTMLElement | null;
const Frame = createContext<{ comp: boolean; sub: Slot; actions: Slot; frozen: Slot }>({ comp: false, sub: null, actions: null, frozen: null });

/** True on a computer, false on a phone or tablet. */
export function useComp() {
  const [comp, setComp] = useState(isComp);
  useEffect(() => {
    const m = window.matchMedia(COMP), on = () => setComp(m.matches);
    on(); m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, []);
  return comp;
}

const isTab = (path: string, to: string) => (to === '/' ? path === '/' : path === to || path.startsWith(to + '/'));

/** Stays in view on computers: number tiles with their filters. On phones it sits in the page as usual. */
export function CompFreeze({ children }: { children: ReactNode }) {
  const f = useContext(Frame);
  if (!f.comp) return <>{children}</>;
  return f.frozen ? createPortal(children, f.frozen) : null;
}

/** Stays in view on phones: the search box, the grid / list button or the dates. On computers it sits where it is written. */
export function PhoneFreeze({ kind, children }: { kind: 'search' | 'view' | 'dates'; children: ReactNode }) {
  const f = useContext(Frame);
  if (f.comp) return <>{children}</>;
  return f.frozen ? createPortal(<div className={'pf-' + kind}>{children}</div>, f.frozen) : null;
}

/** A page's short description, buttons and number tiles. On computers they stay in view: the first two in the header, the tiles right under it. */
export function PageHeader({ subtitle, stats, children }: { subtitle?: ReactNode; stats?: ReactNode; children?: ReactNode }) {
  const f = useContext(Frame);
  return (
    <>
      {f.comp
        ? <>{f.sub && createPortal(subtitle, f.sub)}{f.actions && createPortal(children, f.actions)}</>
        : (subtitle || children) && (
          <div className="page-actions mb-3 flex flex-wrap items-center justify-between gap-2">
            {subtitle && <div className="min-w-0 text-xs text-muted-foreground">{subtitle}</div>}
            {children && <div className="flex min-w-0 flex-wrap items-center gap-2">{children}</div>}
          </div>
        )}
      {stats && <StatRow>{stats}</StatRow>}
    </>
  );
}

/** Search, filters and view buttons of a page. Frozen while the page scrolls on computers; on phones, see PhoneFreeze. */
export const PageTools = ({ children }: { children: ReactNode }) => <CompFreeze><div className="page-tools">{children}</div></CompFreeze>;

// ---------- Number tiles ----------

export type Tone = 'main' | 'gold' | 'sky' | 'mint' | 'mango' | 'blush' | 'lilac' | 'rose';
export function Stat({ label, value, tone = 'gold', wide }: { label: string; value: string; tone?: Tone; wide?: boolean }) {
  return (
    <div className={cn('stat-tile', tone === 'main' ? 'tile-main' : 'tile-bright tile-' + tone, wide && 'col-span-2')}>
      <div className="stat-label">{label}</div>
      <div className="stat-value">{value}</div>
    </div>
  );
}
/** The row of number tiles. Frozen on computers. */
export const StatRow = ({ children }: { children: ReactNode }) => <CompFreeze><div className="stat-row tiles">{children}</div></CompFreeze>;
export const StatSkeletons = ({ n }: { n: number }) => <>{Array.from({ length: n }).map((_, i) => <Skeleton key={i} className="h-[4.5rem] rounded-2xl" />)}</>;

/** Whole shillings, for tiles: KES 1,234,568. */
export const kes = (n: number) => `KES ${Math.round(n).toLocaleString('en-US')}`;
/** Short numbers, for charts: 950, 35.8K, 8.6M. */
export const compact = (n: number) => {
  const a = Math.abs(n), f = (v: number, d: number) => String(Number(v.toFixed(d)));
  return a >= 999950 ? f(n / 1e6, 1) + 'M' : a >= 1000 ? f(n / 1000, 1) + 'K' : f(n, 2);
};

// ---------- The frame ----------

export default function AppShell({ app, pages, path, Link, wide, badge, brand, panelKey, person, role, email, actions = [], onSignOut, children }: {
  app: string; pages: ShellPage[]; path: string; Link: LinkType; wide: string; badge: string; brand: string; panelKey: string;
  person: string; role: string; email?: string; actions?: ShellAction[]; onSignOut: () => void; children: ReactNode;
}) {
  const { collapsed, toggle: togglePanel } = usePanel(panelKey);
  const { dark, toggle } = useTheme();
  const comp = useComp();
  const [more, setMore] = useState(false);
  const [sub, setSub] = useState<Slot>(null);
  const [slot, setSlot] = useState<Slot>(null);
  const [frozen, setFrozen] = useState<Slot>(null);
  const row = useRef<HTMLElement>(null);

  const isOn = (p: Pick<ShellPage, 'tabs'>) => p.tabs.some((t) => isTab(path, t.to));
  const page = pages.find(isOn) ?? pages[0];
  const open = page.split || page.tabs.length > 1 ? page.tabs.find((t) => isTab(path, t.to))?.label : undefined;
  const sections = [...new Set(pages.map((p) => p.section))];
  const tutorial = pages[pages.length - 1];
  const mainPages = pages.filter((p) => p.main), rest = pages.filter((p) => !p.main && p !== tutorial).flatMap(menuItems);

  useEffect(() => { document.documentElement.classList.toggle('zite-badge', !!(window as { __ziteBranding?: boolean }).__ziteBranding); }, []);
  useEffect(() => { document.title = [open, page.label, app].filter(Boolean).join(' · '); }, [open, page.label, app]);
  // Colours the whole screen, pop-ups included, for the open page (see shell.css).
  useEffect(() => { document.documentElement.dataset.page = page.label.toLowerCase(); }, [page.label]);
  // On a narrow phone the tabs slide sideways: keep the open one in view.
  useEffect(() => {
    const on = row.current?.querySelector<HTMLElement>('[aria-current=page]');
    if (row.current && on) row.current.scrollLeft = on.offsetLeft - (row.current.clientWidth - on.offsetWidth) / 2;
  }, [path, comp]);

  const tone = (p: ShellPage) => p.label.toLowerCase();
  const count = (p: Pick<ShellPage, 'count'>) => !!p.count && <span className="nav-count">{p.count}</span>;
  const tabs = page.tabs.length > 1 && (
    <nav ref={row} aria-label={page.label + ' tabs'} data-tour="tabs" className={cn('relative flex min-w-0 overflow-x-auto [scrollbar-width:none]', comp ? 'gap-1' : 'w-full px-1')}>
      {page.tabs.map((t) => {
        const on = isTab(path, t.to);
        return (
          <Link key={t.to} to={t.to} aria-current={on ? 'page' : undefined}
            className={cn('flex h-11 shrink-0 items-center justify-center whitespace-nowrap border-b-[3px] text-sm font-semibold transition-colors', comp ? 'px-3' : 'flex-1 px-2', on ? 'border-primary text-foreground' : 'border-transparent text-foreground/80 hover:text-foreground')}>
            {t.label}
          </Link>
        );
      })}
    </nav>
  );
  const bar = 'relative flex h-14 flex-1 flex-col items-center justify-center gap-1 rounded-xl text-[11px] font-medium leading-none transition';
  const tile = 'relative flex flex-col items-center gap-2 rounded-2xl border bg-card p-3 text-center text-xs font-semibold';

  return (
    <Frame.Provider value={{ comp, sub, actions: slot, frozen }}>
      <div className="comp-row flex h-dvh flex-col overflow-hidden lg:flex-row">
        {/* Phones and tablets: logo, page name and light / dark on top */}
        <header className="side-dark phone-only flex shrink-0 items-center gap-2 px-3 py-2">
          <span className="shrink-0 rounded-xl bg-black px-1.5 py-1"><img src={wide} alt={brand} className="h-9 w-[6.75rem] object-contain" /></span>
          {!comp && <div className="min-w-0 flex-1 text-center"><h1 className="truncate font-bold leading-tight">{page.label}</h1>{open && <p className="truncate text-xs font-semibold leading-tight" data-open-tab>{open}</p>}</div>}
          <button onClick={toggle} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl" aria-label="Toggle light / dark mode">{dark ? <Sun className="h-6 w-6" /> : <Moon className="h-6 w-6" />}</button>
        </header>

        {/* Computers: the side panel */}
        <aside className={cn('side-dark comp-only m-3 mr-0 hidden flex-col rounded-2xl transition-[width] duration-300', collapsed ? 'w-[4.25rem]' : 'w-64')}>
          <div className={collapsed ? 'px-1.5 py-2' : 'p-3'}>
            <div className={cn('rounded-2xl bg-black shadow-md', collapsed ? 'p-1' : 'px-2 py-1.5')} title={brand}>
              <img src={collapsed ? badge : wide} alt={brand} className={cn('w-full object-contain', collapsed ? 'h-12 rounded-xl' : 'panel-logo')} />
            </div>
            {!collapsed && <p className="mt-2 text-center text-xs font-semibold">{app}</p>}
          </div>
          <nav className="panel-nav flex-1 overflow-y-auto px-3 pb-1" aria-label="Menu">
            {sections.map((name) => (
              <div key={name} className="space-y-1">
                {!collapsed ? <p className="px-3 text-[10px] font-bold">{name}</p> : <div className="mx-auto h-px w-6 bg-border" />}
                {pages.filter((p) => p.section === name).flatMap(menuItems).map((p) => (
                  <Link key={p.label} to={p.tabs[0].to} title={p.label} data-page={p.page.toLowerCase()} aria-current={isOn(p) ? 'page' : undefined}
                    className={cn('menu-link relative flex items-center gap-3 rounded-xl px-3 text-sm font-semibold transition', collapsed && 'justify-center px-0')}>
                    <p.icon className="h-5 w-5 shrink-0" />{!collapsed && <span className="min-w-0 flex-1 truncate">{p.label}</span>}{count(p)}
                  </Link>
                ))}
              </div>
            ))}
          </nav>
          {actions.length > 0 && (
            <div className="space-y-2 px-3 pb-2">
              {actions.map((a) => (
                <button key={a.label} onClick={a.onClick} disabled={a.busy} title={a.title ?? a.label}
                  className={cn('flex w-full items-center gap-3 rounded-xl bg-muted py-2.5 text-sm font-semibold transition hover:brightness-125 disabled:opacity-60', collapsed ? 'justify-center' : 'px-3')}>
                  {a.busy ? <Loader2 className="h-5 w-5 animate-spin" /> : <a.icon className="h-5 w-5 shrink-0" />}{!collapsed && a.label}
                </button>
              ))}
            </div>
          )}
          <div className={cn('m-3 mt-2 flex rounded-xl border bg-black/25 p-2', collapsed ? 'flex-col items-center gap-2' : 'items-center gap-1')}>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button title="Account" className={cn('flex min-w-0 items-center gap-2 rounded-lg p-1 transition-colors hover:bg-muted', !collapsed && 'flex-1')}>
                  <Avatar className="h-8 w-8"><AvatarFallback className="bg-primary text-xs font-bold text-primary-foreground">{(person[0] || 'G').toUpperCase()}</AvatarFallback></Avatar>
                  {!collapsed && <span className="min-w-0 text-left"><span className="block truncate text-xs font-semibold">{person}</span><span className="block truncate text-[10px]">{role}</span></span>}
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" side="top" className="w-56">
                <DropdownMenuLabel className="truncate">{email || person}</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={onSignOut} className="text-destructive"><LogOut className="mr-2 h-4 w-4" /> Sign Out</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <button onClick={toggle} title="Toggle light / dark mode" aria-label="Toggle light / dark mode" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md transition hover:bg-muted">{dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}</button>
            {/* The right-most button when open, the lowest when collapsed. */}
            <button onClick={togglePanel} aria-expanded={!collapsed} aria-label={collapsed ? 'Open the menu' : 'Collapse the menu'} title={collapsed ? 'Open the menu: icons and names' : 'Collapse the menu: icons only'} data-tour="panel"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md transition hover:bg-muted">
              {collapsed ? <PanelLeftOpen className="h-5 w-5" /> : <PanelLeftClose className="h-5 w-5" />}
            </button>
          </div>
        </aside>

        <div className="flex min-h-0 min-w-0 flex-1 flex-col">
          {/* Frozen: the page scrolls under it. On phones the name is in the top bar, so only the tabs show here. */}
          {comp ? (
            <div className="page-bar flex shrink-0 flex-wrap items-center gap-x-5 gap-y-1 border-b px-6 py-2">
              <div className="flex min-h-11 min-w-0 items-center gap-3">
                <page.icon className="h-10 w-10 shrink-0 rounded-xl bg-primary p-2 text-primary-foreground shadow-md" />
                <div className="min-w-0">
                  <div className="flex items-baseline gap-2 whitespace-nowrap"><h1 className="font-bold">{page.label}</h1>{open && <span className="text-lg font-semibold leading-tight" data-open-tab><span aria-hidden="true">› </span>{open}</span>}</div>
                  <div ref={setSub} className="text-xs text-muted-foreground" />
                </div>
              </div>
              {tabs}
              <div ref={setSlot} className="ml-auto flex flex-wrap items-center justify-end gap-2" />
            </div>
          ) : tabs && <div className="page-bar shrink-0 border-b">{tabs}</div>}
          <div ref={setFrozen} className={cn('frozen', comp ? 'frozen-comp' : 'frozen-phone')} />
          <main className="min-h-0 min-w-0 flex-1 overflow-y-auto">
            <div key={path} className="animate-rise flex min-h-full flex-col p-3 lg:p-6">{children}</div>
          </main>
        </div>

        {/* Phones and tablets: named icons at the bottom, everything else under More */}
        <nav className="phone-only relative z-30 flex shrink-0 gap-1 border-t bg-card px-2 pb-[max(0.25rem,env(safe-area-inset-bottom))] pt-1 shadow-[0_-6px_20px_rgb(20_10_14/0.18)]" aria-label="Main">
          {mainPages.map((p) => (
            <Link key={p.label} to={p.tabs[0].to} title={p.label} aria-label={p.label} data-page={tone(p)} aria-current={isOn(p) ? 'page' : undefined} className={cn(bar, 'bar-link', isOn(p) && 'font-bold')}>
              <p.icon className="h-6 w-6" />{p.label}{count(p)}
            </Link>
          ))}
          <button onClick={() => setMore(true)} aria-label="More" title="More" className={cn(bar, !page.main && 'font-bold')}><Menu className="h-6 w-6" />More</button>
        </nav>
        <Sheet open={more} onOpenChange={setMore}>
          <SheetContent side="bottom" className="max-h-[85dvh] overflow-y-auto rounded-t-3xl">
            <SheetHeader><SheetTitle className="truncate">{person}</SheetTitle><SheetDescription className="truncate">{role}</SheetDescription></SheetHeader>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {rest.map((p) => <Link key={p.label} to={p.tabs[0].to} data-page={p.page.toLowerCase()} onClick={() => setMore(false)} className={cn(tile, isOn(p) && 'ring-2 ring-primary')}><p.icon className="h-6 w-6 text-primary" />{p.label}</Link>)}
              {actions.map((a) => <button key={a.label} className={tile} disabled={a.busy} onClick={() => { setMore(false); a.onClick(); }}><a.icon className="h-6 w-6 text-primary" />{a.label}</button>)}
              <button className={cn(tile, 'text-destructive')} onClick={onSignOut}><LogOut className="h-6 w-6" />Sign Out</button>
              <Link to={tutorial.tabs[0].to} onClick={() => setMore(false)} className={cn(tile, isOn(tutorial) && 'ring-2 ring-primary')}><CirclePlay className="h-6 w-6 text-primary" />Tutorial</Link>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </Frame.Provider>
  );
}
