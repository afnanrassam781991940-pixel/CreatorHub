# Project memory

## Product intent & audience

- CreatorFlow: cloud SaaS workspace for content creators, influencers, and digital entrepreneurs.
- Unifies social media sales management, customer orders, payment verification, and financial accounting.
- Target presentation audience: investors, tech partners, and the "100 Dreams" initiative.
- Demo-first prototype: clearly labeled demo data and demo connections; no real Instagram/TikTok/WhatsApp/Facebook/bank/payment gateway integrations.

## Brand personality & voice

- Professional, premium fintech-inspired identity; clean and elegant, not cluttered.
- Trustworthy and transparent about demo/simulated nature of data and integrations.

## Visual design & UX direction

- Layout: dark navy sidebar + light workspace; responsive desktop/tablet/mobile.
- Accents: subtle purple; avoid excessive gradients and unnecessary animations.
- Typography: Inter.
- Reusable UI primitives: cards, badges, charts, table primitives.
- Persistent "Demo mode active" banner; all social/demo data clearly labeled as demo.
- Icons via lucide-react (including platform icons, e.g. Facebook); modules imported via `@/` alias to `src/`.

## Decisions, constraints & rationale

- Tech: Vite + React + Tailwind + Lucide React; no extra UI theme/icon packages.
- Backend: Supabase persistence (orders + payment verifications tables), seeded with ~30 realistic demo orders and matching verification records.
- Payment safety model: receipt image AI extraction never auto-confirms payments; only simulated provider/bank transaction confirmation marks a payment verified.
- Three verification states: Pending, Verified, Unmatched.
- Subscription tiers: Starter (free), Creator Pro ($19), Business ($49) — placeholder pricing, no real payments.
- CSV/Excel export on Smart Ledger using demo data.
- Orders page supports add, search, filter (status and channel), and view.
- Social workspace uses demo Connect/Disconnect toggles; real connections require official API authorization.
- Supported social channels: Instagram, WhatsApp, TikTok, and Facebook — Facebook added as a first-class channel (connection card, official icon, followers/growth metrics, dashboard activity, messages + message filtering, analytics for reach/engagement/revenue) without removing or modifying existing platforms.
- Structure intentionally leaves room for official APIs and secure backend integrations later.

## Open questions & assumptions

- Supabase is the intended persistence layer (assumed from build); swap out if backend direction changes.
- Pricing values are placeholders; final pricing and currency not confirmed.
- Multi-tenant vs single-tenant not specified; currently single-tenant demo.
- Official API integration timeline and providers not yet defined for all four channels.