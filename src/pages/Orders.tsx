import { useMemo, useState } from 'react';
import { Search, Plus, X, Loader2 } from 'lucide-react';
import {
  Card,
  CardHeader,
  StatusBadge,
  ChannelChip,
  DemoBadge,
  EmptyState,
  PageHeader,
} from '@/components/ui';
import { CHANNELS, createOrder, type Order, type Channel } from '@/lib/supabase';
import { fmtCurrencyExact, fmtDate, sumBy } from '@/lib/analytics';

const STATUS_FILTERS = ['all', 'verified', 'pending', 'unmatched'] as const;

function AddOrderModal({
  onClose,
  onCreated,
}: {
  onClose: () => void;
  onCreated: (o: Order) => void;
}) {
  const [customer, setCustomer] = useState('');
  const [product, setProduct] = useState('');
  const [channel, setChannel] = useState<Channel>('Instagram');
  const [amount, setAmount] = useState('');
  const [status, setStatus] = useState<Order['payment_status']>('pending');
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const valid = customer.trim() && product.trim() && Number(amount) > 0;

  const submit = async () => {
    if (!valid || saving) return;
    setSaving(true);
    setErr(null);
    try {
      const nextNum = Math.floor(Math.random() * 9000) + 1000;
      const order = await createOrder({
        order_code: `CF-${nextNum}`,
        customer_name: customer.trim(),
        product: product.trim(),
        channel,
        amount: Number(amount),
        payment_status: status,
        order_date: new Date().toISOString().slice(0, 10),
      });
      onCreated(order);
      onClose();
    } catch (e) {
      setErr(e instanceof Error ? e.message : 'Could not save the demo order.');
    } finally {
      setSaving(false);
    }
  };

  const field =
    'w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-navy-950 placeholder:text-slate-400 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100';

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-navy-950/50 p-0 sm:items-center sm:p-4" onClick={onClose}>
      <div
        className="w-full max-w-md rounded-t-2xl bg-white p-6 shadow-raised sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold text-navy-950">Add demo order</h3>
          <button onClick={onClose} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600">
            <X size={18} />
          </button>
        </div>
        <p className="mt-1 text-xs text-slate-500">Saved to your demo dataset — clearly test data, no real customers.</p>

        <div className="mt-5 space-y-4">
          <div>
            <label className="mb-1 block text-xs font-medium text-navy-900">Customer name</label>
            <input className={field} value={customer} onChange={(e) => setCustomer(e.target.value)} placeholder="e.g. Jamie Rivera" />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-navy-900">Product or service</label>
            <input className={field} value={product} onChange={(e) => setProduct(e.target.value)} placeholder="e.g. 1:1 Coaching Session" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1 block text-xs font-medium text-navy-900">Sales channel</label>
              <select className={field} value={channel} onChange={(e) => setChannel(e.target.value as Channel)}>
                {CHANNELS.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-navy-900">Amount (USD)</label>
              <input className={field} type="number" min="0" step="0.01" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="0.00" />
            </div>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-navy-900">Payment status</label>
            <select className={field} value={status} onChange={(e) => setStatus(e.target.value as Order['payment_status'])}>
              <option value="pending">Pending</option>
              <option value="verified">Verified (demo)</option>
              <option value="unmatched">Unmatched</option>
            </select>
          </div>
          {err && <p className="text-xs text-rose-600">{err}</p>}
          <div className="flex gap-3 pt-1">
            <button
              onClick={submit}
              disabled={!valid || saving}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-navy-950 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-navy-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {saving && <Loader2 size={15} className="animate-spin" />}
              Save demo order
            </button>
            <button
              onClick={onClose}
              className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Orders({
  orders,
  loading,
  error,
  onCreated,
}: {
  orders: Order[];
  loading: boolean;
  error: string | null;
  onCreated: (o: Order) => void;
}) {
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<(typeof STATUS_FILTERS)[number]>('all');
  const [channelFilter, setChannelFilter] = useState<string>('all');
  const [showAdd, setShowAdd] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return orders.filter((o) => {
      if (statusFilter !== 'all' && o.payment_status !== statusFilter) return false;
      if (channelFilter !== 'all' && o.channel !== channelFilter) return false;
      if (
        q &&
        ![o.customer_name, o.product, o.order_code].some((v) => v.toLowerCase().includes(q))
      )
        return false;
      return true;
    });
  }, [orders, query, statusFilter, channelFilter]);

  const filteredTotal = sumBy(filtered, (o) => Number(o.amount));

  const selectCls =
    'rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-navy-950 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100';

  return (
    <div className="space-y-6">
      <PageHeader
        title="Orders Management"
        description="Track every demo sale across your channels — search, filter and add sample orders to explore the workflow."
      >
        <DemoBadge />
        <button
          onClick={() => setShowAdd(true)}
          className="inline-flex items-center gap-2 rounded-lg bg-navy-950 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-navy-800"
        >
          <Plus size={16} />
          Add demo order
        </button>
      </PageHeader>

      <Card>
        <div className="flex flex-col gap-3 border-b border-slate-100 p-4 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search customer, product or order ID..."
              className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm text-navy-950 placeholder:text-slate-400 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <div className="flex rounded-lg border border-slate-200 bg-white p-0.5">
              {STATUS_FILTERS.map((s) => (
                <button
                  key={s}
                  onClick={() => setStatusFilter(s)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium capitalize transition-colors ${
                    statusFilter === s ? 'bg-navy-950 text-white' : 'text-slate-500 hover:text-navy-900'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
            <select className={selectCls} value={channelFilter} onChange={(e) => setChannelFilter(e.target.value)}>
              <option value="all">All channels</option>
              {CHANNELS.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          {error ? (
            <EmptyState message={`Could not load demo orders: ${error}`} />
          ) : loading ? (
            <div className="space-y-2 p-5">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="h-12 animate-pulse rounded-lg bg-slate-100" />
              ))}
            </div>
          ) : (
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-100 text-xs uppercase tracking-wide text-slate-500">
                  <th className="px-5 py-3 font-medium">Order ID</th>
                  <th className="px-5 py-3 font-medium">Customer</th>
                  <th className="px-5 py-3 font-medium">Product / Service</th>
                  <th className="px-5 py-3 font-medium">Channel</th>
                  <th className="px-5 py-3 text-right font-medium">Amount</th>
                  <th className="px-5 py-3 font-medium">Payment Status</th>
                  <th className="px-5 py-3 font-medium">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((o) => (
                  <tr key={o.id} className="transition-colors hover:bg-slate-50">
                    <td className="px-5 py-3.5 font-medium text-navy-900">{o.order_code}</td>
                    <td className="px-5 py-3.5 text-navy-900">{o.customer_name}</td>
                    <td className="max-w-[220px] truncate px-5 py-3.5 text-slate-600">{o.product}</td>
                    <td className="px-5 py-3.5"><ChannelChip channel={o.channel} /></td>
                    <td className="px-5 py-3.5 text-right font-semibold text-navy-950">
                      {fmtCurrencyExact(Number(o.amount))}
                    </td>
                    <td className="px-5 py-3.5"><StatusBadge status={o.payment_status} /></td>
                    <td className="px-5 py-3.5 text-slate-500">{fmtDate(o.order_date)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          {!loading && !error && filtered.length === 0 && (
            <EmptyState message="No demo orders match your search or filters." />
          )}
        </div>

        <div className="flex items-center justify-between border-t border-slate-100 px-5 py-3 text-xs text-slate-500">
          <span>
            {filtered.length} of {orders.length} demo orders
          </span>
          <span>
            Filtered total: <strong className="text-navy-900">{fmtCurrencyExact(filteredTotal)}</strong>
          </span>
        </div>
      </Card>

      {showAdd && <AddOrderModal onClose={() => setShowAdd(false)} onCreated={onCreated} />}
    </div>
  );
}
