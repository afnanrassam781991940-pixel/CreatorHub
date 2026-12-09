import { Download } from 'lucide-react';
import { Card, CardHeader, StatCard, StatusBadge, ChannelChip, DemoBadge, PageHeader, EmptyState } from '@/components/ui';
import { BarChart, HBarList } from '@/components/charts';
import type { Order } from '@/lib/supabase';
import {
  fmtCurrency,
  fmtCurrencyExact,
  fmtDate,
  sumBy,
  groupByChannel,
  monthlySeries,
  downloadCsv,
} from '@/lib/analytics';

export default function SmartLedger({ orders, error }: { orders: Order[]; error: string | null }) {
  const verified = orders.filter((o) => o.payment_status === 'verified');
  const gross = sumBy(verified, (o) => Number(o.amount));
  const fees = gross * 0.029;
  const net = gross - fees;
  const months = monthlySeries(orders);
  const channels = groupByChannel(orders);

  const exportCsv = () => {
    downloadCsv(
      'creatorflow-demo-ledger.csv',
      ['Order ID', 'Customer', 'Product', 'Channel', 'Amount', 'Fee (2.9%)', 'Net', 'Status', 'Date'],
      orders.map((o) => {
        const amt = Number(o.amount);
        return [
          o.order_code,
          o.customer_name,
          o.product,
          o.channel,
          amt.toFixed(2),
          (amt * 0.029).toFixed(2),
          (amt * 0.971).toFixed(2),
          o.payment_status,
          o.order_date,
        ];
      })
    );
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Smart Ledger"
        description="Automated accounting view of your demo sales: gross revenue, processing fees and net revenue, updated from your order records."
      >
        <DemoBadge />
        <button
          onClick={exportCsv}
          disabled={orders.length === 0}
          className="inline-flex items-center gap-2 rounded-lg bg-navy-950 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-navy-800 disabled:opacity-50"
        >
          <Download size={16} />
          Export to Excel / CSV
        </button>
      </PageHeader>

      {error && (
        <Card className="p-4">
          <p className="text-sm text-rose-600">Could not load demo ledger data: {error}</p>
        </Card>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          label="Gross Revenue"
          value={fmtCurrency(gross)}
          helper={`${verified.length} verified demo sales`}
          icon={<span className="text-sm font-semibold">$</span>}
        />
        <StatCard
          label="Payment Fees"
          value={fmtCurrencyExact(fees)}
          helper="Demo rate: 2.9% per transaction"
          icon={<span className="text-sm font-semibold">%</span>}
          tone="warning"
        />
        <StatCard
          label="Net Revenue"
          value={fmtCurrency(net)}
          helper="What reaches your account (demo)"
          icon={<span className="text-sm font-semibold">N</span>}
          tone="success"
        />
      </div>

      <Card>
        <CardHeader
          title="Monthly Revenue"
          subtitle="Verified demo revenue per month (net of nothing, gross shown)"
          action={<DemoBadge label="Demo chart" />}
        />
        <div className="p-5">
          <BarChart data={months.map((m) => ({ label: m.label, value: m.revenue }))} formatValue={fmtCurrency} />
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-5">
        <Card className="xl:col-span-2">
          <CardHeader title="Sales by Channel" subtitle="Verified demo revenue share" />
          <div className="p-5">
            {channels.length === 0 ? (
              <EmptyState message="No verified demo sales yet." />
            ) : (
              <HBarList data={channels.map((c) => ({ label: c.channel, value: c.revenue }))} formatValue={fmtCurrency} />
            )}
          </div>
        </Card>

        <Card className="xl:col-span-3">
          <CardHeader
            title="Transaction History"
            subtitle="Most recent 10 demo transactions"
            action={<DemoBadge />}
          />
          <div className="max-h-[380px] divide-y divide-slate-100 overflow-y-auto">
            {verified.slice(0, 10).map((o) => {
              const amt = Number(o.amount);
              return (
                <div key={o.id} className="flex items-center justify-between gap-3 px-5 py-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-navy-900">{o.order_code}</p>
                    <p className="truncate text-xs text-slate-500">
                      {o.customer_name} · {fmtDate(o.order_date)}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-3">
                    <ChannelChip channel={o.channel} />
                    <div className="text-right">
                      <p className="text-sm font-semibold text-navy-950">{fmtCurrencyExact(amt)}</p>
                      <p className="text-[11px] text-emerald-600">
                        net {fmtCurrencyExact(amt * 0.971)}
                      </p>
                    </div>
                    <StatusBadge status={o.payment_status} />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
}
