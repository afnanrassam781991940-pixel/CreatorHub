import { useRef, useState } from 'react';
import {
  UploadCloud,
  FileImage,
  CheckCircle2,
  Clock,
  LinkIcon,
  ScanLine,
  ShieldCheck,
  Loader2,
  X,
  ShieldAlert,
} from 'lucide-react';
import { Card, CardHeader, StatusBadge, DemoBadge, EmptyState, PageHeader } from '@/components/ui';
import {
  updateVerificationStatus,
  type PaymentVerification,
} from '@/lib/supabase';
import { fmtCurrencyExact, fmtDate } from '@/lib/analytics';

type Tab = 'pending' | 'verified' | 'unmatched';

type UploadState = {
  fileName: string;
  amount: string;
  reference: string;
  date: string;
  status: 'extracting' | 'done';
};

const TABS: { id: Tab; label: string; icon: typeof Clock }[] = [
  { id: 'pending', label: 'Pending Verification', icon: Clock },
  { id: 'verified', label: 'Verified', icon: CheckCircle2 },
  { id: 'unmatched', label: 'Unmatched', icon: LinkIcon },
];

function UploadPanel() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [upload, setUpload] = useState<UploadState | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const pickFile = () => inputRef.current?.click();

  const onFile = (file?: File) => {
    if (!file) return;
    setSubmitted(false);
    setUpload({ fileName: file.name, amount: '', reference: '', date: '', status: 'extracting' });
    // Simulated AI extraction on demo data — never auto-verifies payment.
    setTimeout(() => {
      setUpload({
        fileName: file.name,
        amount: '180.00',
        reference: 'TXN-8F3KD92Q',
        date: new Date().toISOString().slice(0, 10),
        status: 'done',
      });
    }, 1200);
  };

  const drop = (e: React.DragEvent) => {
    e.preventDefault();
    onFile(e.dataTransfer.files?.[0]);
  };

  return (
    <Card className="p-5">
      <div className="flex items-center gap-2">
        <h3 className="text-sm font-semibold text-navy-950">Upload payment receipt</h3>
        <DemoBadge label="Demo extraction" />
      </div>
      <p className="mt-1 text-xs text-slate-500">
        Drop a sample screenshot to preview how AI extraction works. No image is uploaded or
        stored, and no real payment is ever confirmed this way.
      </p>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => onFile(e.target.files?.[0] ?? undefined)}
      />

      <div
        onClick={pickFile}
        onDragOver={(e) => e.preventDefault()}
        onDrop={drop}
        className="mt-4 flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 px-6 py-10 text-center transition-colors hover:border-brand-300 hover:bg-brand-50/40"
      >
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white text-brand-600 shadow-card">
          <UploadCloud size={22} />
        </span>
        <p className="mt-3 text-sm font-medium text-navy-900">
          Click to choose an image or drag it here
        </p>
        <p className="mt-1 text-xs text-slate-500">PNG, JPG up to 5 MB · demo only</p>
      </div>

      {upload && (
        <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <FileImage size={18} className="text-brand-600" />
              <span className="text-sm font-medium text-navy-900">{upload.fileName}</span>
            </div>
            <button
              onClick={() => { setUpload(null); setSubmitted(false); }}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
            >
              <X size={16} />
            </button>
          </div>

          {upload.status === 'extracting' ? (
            <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
              <ScanLine size={15} className="animate-pulse text-brand-600" />
              Simulated AI is reading the receipt (demo)...
            </div>
          ) : (
            <>
              <p className="mt-3 text-[11px] font-medium uppercase tracking-wide text-slate-400">
                AI extraction preview (simulated)
              </p>
              <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-lg bg-slate-50 p-3">
                  <p className="text-[11px] text-slate-500">Amount</p>
                  <p className="text-sm font-semibold text-navy-950">${upload.amount}</p>
                </div>
                <div className="rounded-lg bg-slate-50 p-3">
                  <p className="text-[11px] text-slate-500">Transaction reference</p>
                  <p className="text-sm font-semibold text-navy-950">{upload.reference}</p>
                </div>
                <div className="rounded-lg bg-slate-50 p-3">
                  <p className="text-[11px] text-slate-500">Date</p>
                  <p className="text-sm font-semibold text-navy-950">{fmtDate(upload.date)}</p>
                </div>
              </div>
              <div className="mt-3 flex gap-2 rounded-lg bg-amber-50 p-3 text-[11px] leading-relaxed text-amber-800">
                <ShieldAlert size={14} className="mt-0.5 shrink-0" />
                Extraction is a demonstration only. This receipt will remain
                <strong className="mx-1">pending</strong> until a trusted payment provider or bank
                confirms the transaction. AI never verifies payments.
              </div>
              <button
                onClick={() => setSubmitted(true)}
                className="mt-3 w-full rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-navy-900 transition-colors hover:bg-slate-50"
              >
                {submitted ? 'Added to pending queue (demo)' : 'Add to pending verification queue'}
              </button>
            </>
          )}
        </div>
      )}
    </Card>
  );
}

function VerificationRow({
  v,
  onReview,
}: {
  v: PaymentVerification;
  onReview: (id: string, decision: 'verified' | 'unmatched') => void;
}) {
  const [busy, setBusy] = useState(false);

  const act = async (decision: 'verified' | 'unmatched') => {
    if (busy) return;
    setBusy(true);
    try {
      await onReview(v.id, decision);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <p className="text-sm font-medium text-navy-900">
          {v.order_code} · {v.customer_name}
        </p>
        <p className="mt-0.5 text-xs text-slate-500">
          Ref {v.extracted_reference ?? '—'} · {fmtCurrencyExact(Number(v.extracted_amount ?? 0))} ·{' '}
          {v.extracted_date ? fmtDate(v.extracted_date) : '—'}
        </p>
        {v.verified_by && (
          <p className="mt-0.5 flex items-center gap-1 text-[11px] text-emerald-600">
            <ShieldCheck size={12} /> Confirmed by {v.verified_by} (demo record)
          </p>
        )}
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <StatusBadge status={v.status} />
        {v.status === 'pending' && (
          <>
            <button
              onClick={() => act('unmatched')}
              disabled={busy}
              className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-50 disabled:opacity-50"
            >
              Mark unmatched
            </button>
            <button
              onClick={() => act('verified')}
              disabled={busy}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-emerald-700 disabled:opacity-50"
            >
              {busy ? <Loader2 size={13} className="animate-spin" /> : <ShieldCheck size={13} />}
              Confirm via provider
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default function PaymentVerification({
  verifications,
  loading,
  onChanged,
}: {
  verifications: PaymentVerification[];
  loading: boolean;
  onChanged: () => void;
}) {
  const [tab, setTab] = useState<Tab>('pending');

  const review = async (id: string, decision: 'verified' | 'unmatched') => {
    await updateVerificationStatus(
      id,
      decision,
      decision === 'verified' ? 'Bank confirmation (simulated)' : null
    );
    onChanged();
  };

  const counts: Record<Tab, number> = {
    pending: verifications.filter((v) => v.status === 'pending').length,
    verified: verifications.filter((v) => v.status === 'verified').length,
    unmatched: verifications.filter((v) => v.status === 'unmatched').length,
  };

  const rows = verifications.filter((v) => v.status === tab);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Smart Payment Verification"
        description="Review receipt submissions against matching orders. Verification status can only be confirmed by a trusted payment provider or bank — never by reading a receipt."
      >
        <DemoBadge />
      </PageHeader>

      <Card className="border-navy-200 bg-navy-50/60 p-4">
        <p className="flex gap-2 text-xs leading-relaxed text-navy-800">
          <ShieldAlert size={16} className="mt-0.5 shrink-0 text-brand-600" />
          <span>
            <strong>Safety model:</strong> AI extraction only reads the receipt to pre-fill
            details. A payment becomes <strong>verified</strong> exclusively through a payment
            provider or bank confirmation. Everything here is simulated demo data — no real
            financial verification happens.
          </span>
        </p>
      </Card>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-5">
        <div className="xl:col-span-2">
          <UploadPanel />
        </div>

        <Card className="xl:col-span-3">
          <CardHeader title="Verification queue" subtitle="Demo records, grouped by status" />
          <div className="flex gap-1 border-b border-slate-100 px-4 pt-3">
            {TABS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setTab(id)}
                className={`flex items-center gap-1.5 border-b-2 px-3 pb-2.5 pt-1 text-xs font-medium transition-colors ${
                  tab === id
                    ? 'border-brand-600 text-brand-700'
                    : 'border-transparent text-slate-500 hover:text-navy-900'
                }`}
              >
                <Icon size={14} />
                {label}
                <span
                  className={`ml-0.5 rounded-full px-1.5 py-0.5 text-[10px] ${
                    tab === id ? 'bg-brand-50 text-brand-700' : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {counts[id]}
                </span>
              </button>
            ))}
          </div>
          <div className="divide-y divide-slate-100">
            {loading ? (
              <div className="space-y-2 p-5">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="h-12 animate-pulse rounded-lg bg-slate-100" />
                ))}
              </div>
            ) : rows.length === 0 ? (
              <EmptyState message={`No ${tab} demo verifications right now.`} />
            ) : (
              rows.map((v) => <VerificationRow key={v.id} v={v} onReview={review} />)
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
