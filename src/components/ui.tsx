import type { ReactNode } from 'react';

export function Card({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-xl border border-slate-200 bg-white shadow-card ${className}`}
    >
      {children}
    </div>
  );
}

export function CardHeader({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-slate-100 px-5 py-4">
      <div>
        <h3 className="text-sm font-semibold text-navy-900">{title}</h3>
        {subtitle && <p className="mt-0.5 text-xs text-slate-500">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export function DemoBadge({ label = 'Demo data' }: { label?: string }) {
  return <span className="demo-tag">{label}</span>;
}

export function PageHeader({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-navy-950">{title}</h1>
        <p className="mt-1 max-w-2xl text-sm leading-relaxed text-slate-500">{description}</p>
      </div>
      {children && <div className="flex shrink-0 items-center gap-2">{children}</div>}
    </div>
  );
}

const statusStyles: Record<string, string> = {
  verified: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  pending: 'bg-amber-50 text-amber-700 border-amber-200',
  unmatched: 'bg-rose-50 text-rose-700 border-rose-200',
};

export function StatusBadge({ status }: { status: string }) {
  const style = statusStyles[status] ?? 'bg-slate-50 text-slate-600 border-slate-200';
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium capitalize ${style}`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          status === 'verified'
            ? 'bg-emerald-500'
            : status === 'pending'
              ? 'bg-amber-500'
              : 'bg-rose-500'
        }`}
      />
      {status === 'unmatched' ? 'Unmatched' : status}
    </span>
  );
}

export function ChannelChip({ channel }: { channel: string }) {
  const styles: Record<string, string> = {
    Instagram: 'bg-pink-50 text-pink-700 border-pink-200',
    WhatsApp: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    TikTok: 'bg-slate-100 text-navy-800 border-slate-200',
    Direct: 'bg-blue-50 text-blue-700 border-blue-200',
  };
  return (
    <span
      className={`inline-flex rounded-md border px-2 py-0.5 text-xs font-medium ${styles[channel] ?? styles.Direct}`}
    >
      {channel}
    </span>
  );
}

export function StatCard({
  label,
  value,
  helper,
  icon,
  tone = 'default',
}: {
  label: string;
  value: string;
  helper?: string;
  icon: ReactNode;
  tone?: 'default' | 'success' | 'warning' | 'brand';
}) {
  const iconTones: Record<string, string> = {
    default: 'bg-navy-50 text-navy-700',
    success: 'bg-emerald-50 text-emerald-600',
    warning: 'bg-amber-50 text-amber-600',
    brand: 'bg-brand-50 text-brand-600',
  };
  return (
    <Card className="p-5 transition-shadow hover:shadow-raised">
      <div className="flex items-center justify-between">
        <p className="text-xs font-medium uppercase tracking-wide text-slate-500">{label}</p>
        <span
          className={`inline-flex h-9 w-9 items-center justify-center rounded-lg ${iconTones[tone]}`}
        >
          {icon}
        </span>
      </div>
      <p className="mt-3 text-2xl font-semibold tracking-tight text-navy-950">{value}</p>
      {helper && <p className="mt-1 text-xs text-slate-500">{helper}</p>}
    </Card>
  );
}

export function EmptyState({ message }: { message: string }) {
  return (
    <div className="px-5 py-12 text-center text-sm text-slate-500">{message}</div>
  );
}
