import { useState } from 'react';
import {
  Facebook,
  Instagram,
  MessageCircle,
  Music2,
  Link2,
  ShieldAlert,
  Inbox,
  Tag,
} from 'lucide-react';
import { Card, CardHeader, PageHeader, DemoBadge } from '@/components/ui';
import type { Order } from '@/lib/supabase';
import { fmtCurrency } from '@/lib/analytics';

const CHANNEL_META = {
  Instagram: {
    icon: Instagram,
    tint: 'bg-pink-50 text-pink-600 border-pink-200',
    blurb: 'Direct messages, story replies and comment-driven orders.',
  },
  Facebook: {
    icon: Facebook,
    tint: 'bg-blue-50 text-blue-700 border-blue-200',
    blurb: 'Page comments, Messenger conversations and social reach.',
  },
  WhatsApp: {
    icon: MessageCircle,
    tint: 'bg-emerald-50 text-emerald-600 border-emerald-200',
    blurb: 'Customer chats, catalog sharing and payment confirmations.',
  },
  TikTok: {
    icon: Music2,
    tint: 'bg-slate-100 text-navy-800 border-slate-200',
    blurb: 'Video-driven sales from links in bio and live sessions.',
  },
} as const;

function ConnectionCard({
  channel,
  status,
  onToggle,
}: {
  channel: keyof typeof CHANNEL_META;
  status: boolean;
  onToggle: () => void;
}) {
  const meta = CHANNEL_META[channel];
  const Icon = meta.icon;
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between">
        <span className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border ${meta.tint}`}>
          <Icon size={20} />
        </span>
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${
            status
              ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
              : 'border-slate-200 bg-slate-50 text-slate-500'
          }`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${status ? 'bg-emerald-500' : 'bg-slate-400'}`} />
          {status ? 'Demo connected' : 'Not connected'}
        </span>
      </div>
      <h3 className="mt-4 text-sm font-semibold text-navy-950">{channel}</h3>
      <p className="mt-1 text-xs leading-relaxed text-slate-500">{meta.blurb}</p>
      <button
        onClick={onToggle}
        className={`mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
          status
            ? 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            : 'bg-navy-950 text-white hover:bg-navy-800'
        }`}
      >
        <Link2 size={15} />
        {status ? 'Disconnect (demo)' : 'Connect (demo)'}
      </button>
      {status && (
        <p className="mt-3 flex gap-1.5 rounded-lg bg-amber-50 px-3 py-2 text-[11px] leading-relaxed text-amber-700">
          <ShieldAlert size={14} className="mt-0.5 shrink-0" />
          Simulated demo connection — this does not access any real {channel} account.
          Real connections require official {channel} API authorization.
        </p>
      )}
    </Card>
  );
}

export default function SocialWorkspace({ orders }: { orders: Order[] }) {
  const [connected, setConnected] = useState<Record<string, boolean>>({
    Instagram: true,
    Facebook: false,
    WhatsApp: false,
    TikTok: false,
  });

  const toggle = (c: string) => setConnected((s) => ({ ...s, [c]: !s[c] }));

  const channelRows = (['Instagram', 'Facebook', 'WhatsApp', 'TikTok'] as const).map((c) => {
    const rows = orders.filter((o) => o.channel === c);
    return {
      channel: c,
      orders: rows.length,
      revenue: rows.filter((o) => o.payment_status === 'verified').reduce((a, o) => a + Number(o.amount), 0),
    };
  });

  const activeOrders = orders.slice(0, 5);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Social Media Workspace"
        description="Organize customer conversations, orders and sales sources from your social channels in one place."
      >
        <DemoBadge />
      </PageHeader>

      <Card className="border-amber-200 bg-amber-50/60 p-4">
        <p className="flex gap-2 text-xs leading-relaxed text-amber-800">
          <ShieldAlert size={16} className="mt-0.5 shrink-0" />
          <span>
            <strong>Demo connections only.</strong> These cards demonstrate how the workspace
            would look. CreatorFlow never simulates real account access — connecting Instagram,
            Facebook, WhatsApp or TikTok in production requires their official business API authorization
            and your explicit consent.
          </span>
        </p>
      </Card>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {(Object.keys(CHANNEL_META) as (keyof typeof CHANNEL_META)[]).map((c) => (
          <ConnectionCard key={c} channel={c} status={connected[c]} onToggle={() => toggle(c)} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <Card>
          <CardHeader title="Sales Sources" subtitle="Demo activity per channel" />
          <div className="divide-y divide-slate-100">
            {channelRows.map((r) => {
              const Icon = CHANNEL_META[r.channel].icon;
              return (
                <div key={r.channel} className="flex items-center justify-between gap-3 px-5 py-4">
                  <div className="flex items-center gap-3">
                    <span className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border ${CHANNEL_META[r.channel].tint}`}>
                      <Icon size={16} />
                    </span>
                    <div>
                      <p className="text-sm font-medium text-navy-900">{r.channel}</p>
                      <p className="text-xs text-slate-500">{r.orders} demo orders</p>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-navy-950">{fmtCurrency(r.revenue)}</span>
                </div>
              );
            })}
          </div>
        </Card>

        <Card>
          <CardHeader title="Customer Interactions Inbox" subtitle="Latest demo conversations needing attention" />
          <div className="divide-y divide-slate-100">
            {activeOrders.length === 0 && (
              <div className="px-5 py-12 text-center text-sm text-slate-500">No demo interactions yet.</div>
            )}
            {activeOrders.map((o) => (
              <div key={o.id} className="flex items-start gap-3 px-5 py-4">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-50 text-xs font-semibold text-brand-700">
                  {o.customer_name.split(' ').map((n) => n[0]).join('')}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="truncate text-sm font-medium text-navy-900">{o.customer_name}</p>
                    <Tag size={12} className="shrink-0 text-slate-400" />
                    <span className="truncate text-xs text-slate-500">{o.channel}</span>
                  </div>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-500">
                    Hi! I'd love to order "{o.product}" — sending my payment receipt now.
                  </p>
                </div>
                <span className="shrink-0 text-sm font-semibold text-navy-950">
                  {fmtCurrency(Number(o.amount))}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
