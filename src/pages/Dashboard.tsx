import { useMemo, type ReactNode } from 'react';
import {
  ArrowUpRight,
  BarChart3,
  Facebook,
  Bell,
  CalendarDays,
  ChevronDown,
  Eye,
  Instagram,
  MessageCircle,
  Music2,
  ShoppingBag,
  UsersRound,
  WalletCards,
  ChevronRight,
  ShoppingCart,
} from 'lucide-react';
import type { Order } from '@/lib/supabase';
import { activityItems, chartData, products } from '@/lib/creatorData';

type SocialChannel = 'Instagram' | 'Facebook' | 'WhatsApp' | 'TikTok';

function SocialIcon({ channel }: { channel: SocialChannel }) {
  if (channel === 'Instagram') {
    return (
      <span className="creator-social-icon creator-social-instagram">
        <Instagram size={31} strokeWidth={2.5} />
      </span>
    );
  }
  if (channel === 'Facebook') {
    return (
      <span className="creator-social-icon creator-social-facebook">
        <Facebook size={31} fill="currentColor" strokeWidth={2.2} />
      </span>
    );
  }
  if (channel === 'WhatsApp') {
    return (
      <span className="creator-social-icon creator-social-whatsapp">
        <MessageCircle size={31} strokeWidth={2.5} />
      </span>
    );
  }
  return (
    <span className="creator-social-icon creator-social-tiktok">
      <Music2 size={31} strokeWidth={2.8} />
    </span>
  );
}

function SocialCard({
  channel,
  stat,
  change,
  tint,
}: {
  channel: SocialChannel;
  stat: string;
  change: string;
  tint: 'pink' | 'green' | 'blue' | 'facebook';
}) {
  return (
    <div className={`creator-channel-card creator-channel-${tint}`}>
      <div className="relative z-10 flex items-start gap-4">
        <SocialIcon channel={channel} />
        <div className="pt-1">
          <p className="text-[16px] font-bold text-[#111553]">{channel}</p>
          <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-[#111553]/80">
            <span className="h-2 w-2 rounded-full bg-[#19ad58]" />
            Connected
          </p>
        </div>
      </div>
      <div className="relative z-10 mt-5 flex items-end justify-between">
        <p className="text-[15px] font-semibold text-[#111553]">
          {stat} <span className="ml-2 text-[#0e9d4d]">↑ {change}</span>
        </p>
        <button className="creator-circle-button" aria-label={`Open ${channel}`}>
          <ArrowUpRight size={21} strokeWidth={2.5} />
        </button>
      </div>
      <span className="creator-channel-watermark">{channel === 'TikTok' ? '♪' : channel === 'Instagram' ? '◯' : channel === 'Facebook' ? 'f' : '◔'}</span>
    </div>
  );
}

function SalesChart() {
  const points = chartData.map((item, index) => `${48 + index * 41},${168 - item.value * 0.22}`).join(' ');
  const areaPoints = `48,168 ${points} 786,168`;
  return (
    <div className="creator-chart-wrap">
      <div className="creator-chart-ylabels">
        <span>750K</span>
        <span>500K</span>
        <span>250K</span>
        <span>0</span>
      </div>
      <div className="relative min-w-0 flex-1">
        <svg viewBox="0 0 830 190" className="h-[205px] w-full overflow-visible" preserveAspectRatio="none" role="img" aria-label="Sales performance chart">
          <defs>
            <linearGradient id="salesArea" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#8441df" stopOpacity=".33" />
              <stop offset="100%" stopColor="#8441df" stopOpacity=".04" />
            </linearGradient>
          </defs>
          {[18, 65, 112, 159].map((y) => (
            <line key={y} x1="0" x2="830" y1={y} y2={y} stroke="#d8cef8" strokeWidth="1" />
          ))}
          {[0, 4, 8, 12, 16].map((x) => (
            <line key={x} x1={x * 41 + 48} x2={x * 41 + 48} y1="18" y2="168" stroke="#e7defd" strokeWidth="1" />
          ))}
          <polygon points={areaPoints} fill="url(#salesArea)" />
          <polyline points={points} fill="none" stroke="#6023dc" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
          {chartData.map((item, index) => (
            <circle key={`${item.label}-${index}`} cx={48 + index * 41} cy={168 - item.value * 0.22} r="3.7" fill="#fff" stroke="#6023dc" strokeWidth="2.3" />
          ))}
          <line x1="582" x2="582" y1="19" y2="169" stroke="#7331d9" strokeDasharray="5 5" />
          <g transform="translate(542 3)">
            <rect width="86" height="34" rx="17" fill="#5522c8" />
            <text x="43" y="22" fill="#fff" fontSize="14" textAnchor="middle" fontWeight="700">↑ +42%</text>
          </g>
        </svg>
        <div className="creator-chart-xlabels">
          {['Nov 27', 'Nov 30', 'Dec 03', 'Dec 06', 'Dec 09'].map((label) => <span key={label}>{label}</span>)}
        </div>
      </div>
    </div>
  );
}

function OverviewStat({ icon, label, value, change }: { icon: ReactNode; label: string; value: string; change: string }) {
  return (
    <div className="creator-overview-stat">
      <span className="creator-stat-icon">{icon}</span>
      <div className="min-w-0">
        <p className="truncate text-[14px] text-[#292b78]">{label}</p>
        <p className="mt-1 text-[24px] font-semibold leading-none text-[#0d1352]">{value}</p>
        <p className="mt-2 text-[13px] font-semibold text-[#0b9c49]">↑ {change}</p>
      </div>
    </div>
  );
}

export default function Dashboard({ orders }: { orders: Order[]; loading?: boolean; error?: string | null }) {
  const orderCount = orders.length || 3500;
  const recentOrder = useMemo(() => orders[0], [orders]);

  return (
    <div className="space-y-5">
      <div className="creator-welcome-row">
        <div>
          <h1 className="creator-welcome-title"><span className="creator-wave-hand">👋</span> Welcome back, Afnan!</h1>
          <p className="creator-welcome-subtitle">Here's what's happening with your business today.</p>
        </div>
        <button className="creator-date-button">
          <CalendarDays size={19} />
          Last 30 Days
          <ChevronDown size={17} />
        </button>
      </div>

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
        <SocialCard channel="Instagram" stat="128K Followers" change="12%" tint="pink" />
        <SocialCard channel="Facebook" stat="86K Followers" change="18%" tint="facebook" />
        <SocialCard channel="WhatsApp" stat="24K Contacts" change="8%" tint="green" />
        <SocialCard channel="TikTok" stat="312K Followers" change="15%" tint="blue" />
      </div>

      <section className="creator-panel creator-overview-panel">
        <div className="creator-section-title-row">
          <div className="flex items-center gap-3">
            <BarChart3 size={23} className="text-[#5b20df]" strokeWidth={2.6} />
            <h2>Overview</h2>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
          <OverviewStat icon={<Eye size={23} />} label="Total Reach" value="1.2M" change="18%" />
          <OverviewStat icon={<UsersRound size={23} />} label="New Followers" value="48K" change="20%" />
          <OverviewStat icon={<ShoppingBag size={23} />} label="Total Orders" value={orderCount > 1000 ? '3.5K' : String(orderCount)} change="22%" />
          <OverviewStat icon={<WalletCards size={23} />} label="Total Revenue" value="$12,450" change="25%" />
        </div>
        <SalesChart />
      </section>

      <div className="grid grid-cols-1 gap-3.5 xl:grid-cols-[1.08fr_.92fr]">
        <section className="creator-panel creator-products-panel">
          <div className="creator-section-title-row">
            <div className="flex items-center gap-3">
              <ShoppingBag size={23} className="text-[#5b20df]" strokeWidth={2.6} />
              <h2>Your Products</h2>
            </div>
            <button className="creator-view-all">View All <ChevronRight size={18} /></button>
          </div>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {products.map((product) => (
              <div key={product.name} className="creator-product-card">
                <img src={product.image} alt={product.name} />
                <div className="mt-2 flex items-center justify-between gap-1">
                  <span className="text-[13px] font-semibold text-[#10144d]">{product.price}</span>
                  <button className="creator-cart-button" aria-label={`Add ${product.name} to cart`}><ShoppingCart size={15} /></button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="creator-panel creator-activity-panel">
          <div className="creator-section-title-row">
            <div className="flex items-center gap-3">
              <Bell size={23} className="text-[#5b20df]" strokeWidth={2.6} />
              <h2>Recent Activity</h2>
            </div>
            <button className="creator-view-all">View All <ChevronRight size={18} /></button>
          </div>
          <div className="divide-y divide-[#e8e0fa]">
            {activityItems.map((item) => (
              <div key={item.channel} className="flex items-center gap-3 py-3.5">
                <span className={`h-2.5 w-2.5 rounded-full ${item.color}`} />
                <SocialIcon channel={item.channel as SocialChannel} />
                <p className="min-w-0 flex-1 truncate text-[14px] font-medium text-[#171a5c]">{item.text}</p>
                <span className="whitespace-nowrap text-[12px] text-[#5d5da1]">{item.time}</span>
              </div>
            ))}
            {recentOrder && <p className="pt-3 text-[11px] text-[#7775aa]">Latest synced order: {recentOrder.order_code}</p>}
          </div>
        </section>
      </div>
    </div>
  );
}
