import { Check, Sparkles } from 'lucide-react';
import { Card, PageHeader, DemoBadge } from '@/components/ui';

const PLANS = [
  {
    name: 'Starter',
    price: '$0',
    period: '/month',
    tagline: 'For creators just getting organized.',
    features: [
      'Up to 30 demo orders per month',
      'Orders management workspace',
      'Manual payment status tracking',
      'Basic Smart Ledger (demo data)',
      '1 social channel (demo connection)',
      'CSV export',
    ],
    cta: 'Start free (demo)',
    highlight: false,
  },
  {
    name: 'Creator Pro',
    price: '$19',
    period: '/month',
    tagline: 'For working creators selling every day.',
    features: [
      'Unlimited demo orders',
      'Smart Payment Verification queue',
      'AI receipt extraction preview (demo)',
      'Full Smart Ledger with fees & net revenue',
      '3 social channels (demo connections)',
      'Reports & Analytics suite',
      'Priority email support',
    ],
    cta: 'Choose Creator Pro',
    highlight: true,
  },
  {
    name: 'Business',
    price: '$49',
    period: '/month',
    tagline: 'For teams and multi-brand creator businesses.',
    features: [
      'Everything in Creator Pro',
      'Unlimited social channels (demo)',
      'Team seats & roles (coming soon)',
      'Advanced analytics & exports',
      'API access for official integrations',
      'Dedicated onboarding',
    ],
    cta: 'Choose Business',
    highlight: false,
  },
];

export default function Plans() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Subscription Plans"
        description="Simple pricing for every stage of your creator business. Prices are placeholders — no real payments are processed in this demo."
      >
        <DemoBadge />
      </PageHeader>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {PLANS.map((p) => (
          <div
            key={p.name}
            className={`relative flex flex-col rounded-2xl border bg-white p-6 shadow-card transition-shadow hover:shadow-raised ${
              p.highlight ? 'border-brand-300 ring-1 ring-brand-200' : 'border-slate-200'
            }`}
          >
            {p.highlight && (
              <span className="absolute -top-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 rounded-full bg-brand-600 px-3 py-1 text-[11px] font-semibold text-white">
                <Sparkles size={11} />
                Most popular
              </span>
            )}
            <h3 className="text-sm font-semibold uppercase tracking-wide text-navy-900">{p.name}</h3>
            <div className="mt-3 flex items-baseline gap-1">
              <span className="text-3xl font-semibold tracking-tight text-navy-950">{p.price}</span>
              <span className="text-sm text-slate-500">{p.period}</span>
            </div>
            <p className="mt-1.5 text-xs text-slate-500">{p.tagline}</p>

            <ul className="mt-5 flex-1 space-y-2.5">
              {p.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-navy-900">
                  <Check size={16} className="mt-0.5 shrink-0 text-emerald-500" />
                  {f}
                </li>
              ))}
            </ul>

            <button
              className={`mt-6 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
                p.highlight
                  ? 'bg-brand-600 text-white hover:bg-brand-700'
                  : 'border border-slate-200 text-navy-900 hover:bg-slate-50'
              }`}
            >
              {p.cta}
            </button>
            <p className="mt-3 text-center text-[11px] text-slate-400">
              Demo only — no payment required or processed
            </p>
          </div>
        ))}
      </div>

      <Card className="p-4">
        <p className="text-xs leading-relaxed text-slate-500">
          All plans are shown with placeholder pricing for demonstration. When launched, billing
          would be handled by a secure payment provider, and official platform integrations
          (Instagram, WhatsApp, TikTok, banks and gateways) would require their official API
          authorization.
        </p>
      </Card>
    </div>
  );
}
