import { useState, type ReactNode } from 'react';
import {
  BarChart3,
  Bell,
  Box,
  ChevronDown,
  CircleHelp,
  LayoutDashboard,
  LineChart,
  Menu,
  MessageCircle,
  Play,
  Rocket,
  Settings,
  ShoppingBag,
  Sparkles,
  UsersRound,
  X,
} from 'lucide-react';
import { creatorAvatar } from '@/lib/creatorData';

export type PageId =
  | 'dashboard'
  | 'accounts'
  | 'excel'
  | 'products'
  | 'analytics'
  | 'orders'
  | 'messages'
  | 'settings'
  | 'help';

const NAV: { id: PageId; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'accounts', label: 'Accounts', icon: UsersRound },
  { id: 'excel', label: 'Excel', icon: BarChart3 },
  { id: 'products', label: 'Products', icon: ShoppingBag },
  { id: 'analytics', label: 'Analytics', icon: LineChart },
  { id: 'orders', label: 'Orders', icon: Box },
  { id: 'messages', label: 'Messages', icon: MessageCircle },
  { id: 'settings', label: 'Settings', icon: Settings },
  { id: 'help', label: 'Help', icon: CircleHelp },
];

function BrandMark() {
  return (
    <span className="creator-brand-mark">
      <Play size={26} fill="currentColor" strokeWidth={2.5} />
    </span>
  );
}

function Logo() {
  return (
    <div className="flex items-center gap-3 px-2">
      <BrandMark />
      <div className="leading-none">
        <p className="text-[18px] font-bold tracking-tight text-[#111553]">CreatorHub</p>
        <p className="mt-1 text-[10px] font-medium text-[#111553]/80">Create · Connect · Sell</p>
      </div>
    </div>
  );
}

function Sidebar({ page, onNavigate }: { page: PageId; onNavigate: (p: PageId) => void }) {
  return (
    <aside className="creator-sidebar">
      <Logo />
      <nav className="mt-11 space-y-2">
        {NAV.map(({ id, label, icon: Icon }) => {
          const active = id === page;
          return (
            <button
              key={id}
              onClick={() => onNavigate(id)}
              className={`creator-nav-item ${active ? 'creator-nav-item-active' : ''}`}
            >
              <Icon size={22} strokeWidth={active ? 2.6 : 2} />
              <span>{label}</span>
            </button>
          );
        })}
      </nav>
      <div className="creator-sidebar-spacer" />
      <div className="creator-upgrade-card">
        <div className="mb-1 flex justify-center text-[#f65e4c]"><Rocket size={42} strokeWidth={1.7} /></div>
        <p className="text-[17px] font-bold text-[#10144d]">Grow Your Business</p>
        <p className="mt-2 text-center text-xs leading-relaxed text-[#282b70]">
          All-in-one platform
          <br />
          for creators & sellers
        </p>
        <button className="creator-upgrade-button">Upgrade Plan</button>
      </div>
      <div className="creator-sidebar-wave creator-sidebar-wave-one" />
      <div className="creator-sidebar-wave creator-sidebar-wave-two" />
    </aside>
  );
}

function Topbar({ onMenu }: { onMenu: () => void }) {
  return (
    <header className="creator-topbar">
      <button onClick={onMenu} className="creator-mobile-menu" aria-label="Open navigation">
        <Menu size={22} />
      </button>
      <div className="creator-search">
        <Sparkles size={20} className="text-[#16185c]/50" />
        <input aria-label="Search" placeholder="Search..." />
      </div>
      <div className="ml-auto flex items-center gap-4">
        <button className="relative rounded-full p-2 text-[#111553] transition-colors hover:bg-[#eee8ff]" aria-label="Notifications">
          <Bell size={26} strokeWidth={2} />
          <span className="absolute right-1 top-1 h-2.5 w-2.5 rounded-full border-2 border-white bg-[#ef3860]" />
        </button>
        <img src={creatorAvatar} alt="Afnan profile" className="creator-avatar" />
        <button className="hidden text-[#111553] sm:block" aria-label="Open profile menu">
          <ChevronDown size={19} />
        </button>
      </div>
    </header>
  );
}

export default function Layout({
  page,
  onNavigate,
  children,
}: {
  page: PageId;
  onNavigate: (p: PageId) => void;
  children: ReactNode;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="creator-app-shell">
      <div className="creator-app-frame">
        <Sidebar page={page} onNavigate={onNavigate} />
        {mobileOpen && (
          <div className="creator-mobile-drawer">
            <div className="flex items-center justify-between">
              <Logo />
              <button onClick={() => setMobileOpen(false)} className="rounded-lg p-2 text-[#111553]" aria-label="Close navigation">
                <X size={21} />
              </button>
            </div>
            <div className="mt-8 space-y-2">
              {NAV.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => {
                    onNavigate(id);
                    setMobileOpen(false);
                  }}
                  className={`creator-nav-item ${id === page ? 'creator-nav-item-active' : ''}`}
                >
                  <Icon size={21} />
                  {label}
                </button>
              ))}
            </div>
          </div>
        )}
        <section className="creator-main">
          <Topbar onMenu={() => setMobileOpen(true)} />
          <main className="creator-content">{children}</main>
        </section>
      </div>
    </div>
  );
}
