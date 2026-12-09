import type { Order } from '@/lib/supabase';

export const fmtCurrency = (n: number) =>
  n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

export const fmtCurrencyExact = (n: number) =>
  n.toLocaleString('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2 });

export const fmtDate = (d: string) =>
  new Date(d + (d.length === 10 ? 'T00:00:00' : '')).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

export function sumBy<T>(rows: T[], f: (r: T) => number): number {
  return rows.reduce((acc, r) => acc + f(r), 0);
}

export const FEE_RATE = 0.029; // demo payment processing fee, 2.9%

export function groupByChannel(orders: Order[]) {
  const channels = ['Instagram', 'WhatsApp', 'TikTok', 'Direct'] as const;
  return channels
    .map((channel) => {
      const rows = orders.filter((o) => o.channel === channel && o.payment_status === 'verified');
      return { channel, revenue: sumBy(rows, (o) => Number(o.amount)), count: rows.length };
    })
    .filter((c) => c.count > 0)
    .sort((a, b) => b.revenue - a.revenue);
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function monthlySeries(orders: Order[], months = 6) {
  const out: { label: string; revenue: number; sales: number }[] = [];
  const now = new Date();
  for (let i = months - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    const rows = orders.filter(
      (o) => o.payment_status === 'verified' && o.order_date.startsWith(key)
    );
    out.push({
      label: `${MONTHS[d.getMonth()]} ${String(d.getFullYear()).slice(2)}`,
      revenue: sumBy(rows, (o) => Number(o.amount)),
      sales: rows.length,
    });
  }
  return out;
}

export function topProducts(orders: Order[]) {
  const map = new Map<string, { product: string; revenue: number; units: number }>();
  for (const o of orders) {
    if (o.payment_status !== 'verified') continue;
    const cur = map.get(o.product) ?? { product: o.product, revenue: 0, units: 0 };
    cur.revenue += Number(o.amount);
    cur.units += 1;
    map.set(o.product, cur);
  }
  return [...map.values()].sort((a, b) => b.revenue - a.revenue);
}

export function downloadCsv(filename: string, headers: string[], rows: (string | number)[][]) {
  const esc = (v: string | number) => {
    const s = String(v);
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const csv = [headers.map(esc).join(','), ...rows.map((r) => r.map(esc).join(','))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
