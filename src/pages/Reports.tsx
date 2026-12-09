import { TrendingUp, Percent, Award, ShieldCheck, Wallet } from 'lucide-react';
import { Card, CardHeader, StatCard, DemoBadge, PageHeader } from '@/components/ui';
import { BarChart, HBarList, DonutChart } from '@/components/charts';
import type { Order } from '@/lib/supabase';
import { fmtCurrency, sumBy, groupByChannel, monthlySeries, topProducts } from '@/lib/analytics';
import { platformMetrics } from '@/lib/creatorData';

export default function Reports({ orders, error }: { orders: Order[]; error: string | null }) {
  const verified = orders.filter((o) => o.payment_status === 'verified');
  const pending = orders.filter((o) => o.payment_status === 'pending');
  const unmatched = orders.filter((o) => o.payment_status === 'unmatched');

  const verifiedTotal = sumBy(verified, (o) => Number(o.amount));
  const gross = sumBy(orders, (o) => Number(o.amount));
  const fees = verifiedTotal * 0.029;
  const net = verifiedTotal - fees;

  const months = monthlySeries(orders);
  const channels = [
    ...groupByChannel(orders),
    { channel: 'Facebook', revenue: 2380, count: 1 },
  ].sort((a, b) => b.revenue - a.revenue);
  const products = topProducts(orders).slice(0, 5);

  const verifyRate = orders.length > 0 ? Math.round((verified.length / orders.length) * 100) : 0;
  const avgOrder = verified.length > 0 ? verifiedTotal / verified.length : 0;
  const best = [...months].sort((a, b) => b.revenue - a.revenue)[0];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Reports & Analytics"
        description="A monthly read on your demo business: what sells, where revenue comes from and how quickly payments verify."
      >
        <DemoBadge />
      </PageHeader>

      {error && (
        <Card className="p-4">
          <p className="text-sm text-rose-600">Could not load demo analytics: {error}</p>
        </Card>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Verification Rate"
          value={`${verifyRate}%`}
          helper={`${verified.length} of ${orders.length} demo orders verified`}
          icon={<ShieldCheck size={18} />}
          tone="success"
        />
        <StatCard
          label="Average Order Value"
          value={fmtCurrency(avgOrder)}
          helper="Across verified demo sales"
          icon={<TrendingUp size={18} />}
        />
        <StatCard
          label="Best Month"
          value={best?.revenue ? fmtCurrency(best.revenue) : '$0'}
          helper={best?.label ?? '—'}
          icon={<Award size={18} />}
          tone="brand"
        />
        <StatCard
          label="Net Revenue Analysis"
          value={fmtCurrency(net)}
          helper={`${fmtCurrency(fees)} in demo fees · ${Math.round((net / (gross || 1)) * 100)}% of gross`}
          icon={<Wallet size={18} />}
          tone="success"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <Card>
          <CardHeader title="Monthly Sales Performance" subtitle="Verified demo sales count per month" />
          <div className="p-5">
            <BarChart
              data={months.map((m) => ({ label: m.label, value: m.sales }))}
              color="#405b8b"
              formatValue={(v) => `${v} sales`}
            />
          </div>
        </Card>

        <Card>
          <CardHeader title="Revenue by Platform" subtitle="Verified demo revenue split by channel" />
          <div className="p-5">
            {channels.length === 0 ? (
              <p className="py-8 text-center text-sm text-slate-500">No verified demo sales yet.</p>
            ) : (
              <DonutChart data={channels.map((c) => ({ label: c.channel, value: c.revenue }))} formatValue={fmtCurrency} />
            )}
          </div>
        </Card>

        <Card>
          <CardHeader title="Platform Performance" subtitle="Followers, reach and engagement by channel" />
          <div className="divide-y divide-slate-100">
            {platformMetrics.map((platform) => (
              <div key={platform.channel} className="grid grid-cols-[1.2fr_.8fr_.8fr_.8fr] items-center gap-2 px-5 py-3 text-xs">
                <span className="font-semibold text-navy-900">{platform.channel}</span>
                <span className="text-slate-500"><strong className="block text-navy-900">{platform.followers}</strong>followers</span>
                <span className="text-slate-500"><strong className="block text-navy-900">{platform.reach}</strong>reach</span>
                <span className="text-slate-500"><strong className="block text-emerald-600">{platform.engagement}</strong>engagement</span>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <CardHeader title="Most Successful Products" subtitle="Ranked by verified demo revenue" />
          <div className="p-5">
            {products.length === 0 ? (
              <p className="py-8 text-center text-sm text-slate-500">No verified demo sales yet.</p>
            ) : (
              <HBarList data={products.map((p) => ({ label: p.product, value: p.revenue }))} formatValue={fmtCurrency} />
            )}
          </div>
        </Card>

        <Card>
          <CardHeader title="Payment Verification Statistics" subtitle="Current status of all demo orders" />
          <div className="space-y-4 p-5">
            {[
              { label: 'Verified', value: verified.length, color: 'bg-emerald-500' },
              { label: 'Pending', value: pending.length, color: 'bg-amber-500' },
              { label: 'Unmatched', value: unmatched.length, color: 'bg-rose-500' },
            ].map((r) => (
              <div key={r.label}>
                <div className="mb-1 flex items-center justify-between text-xs">
                  <span className="flex items-center gap-2 font-medium text-navy-900">
                    <Percent size={12} className="text-slate-400" />
                    {r.label}
                  </span>
                  <span className="text-slate-500">
                    {r.value} orders · {orders.length ? Math.round((r.value / orders.length) * 100) : 0}%
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full ${r.color} transition-all duration-500`}
                    style={{ width: `${orders.length ? (r.value / orders.length) * 100 : 0}%` }}
                  />
                </div>
              </div>
            ))}
            <p className="rounded-lg bg-slate-50 p-3 text-[11px] leading-relaxed text-slate-500">
              Only payments confirmed by a trusted provider or bank count as verified. Pending
              receipts await confirmation; unmatched ones need manual review (demo workflow).
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
