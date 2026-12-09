/*
# CreatorFlow demo data tables

1. New Tables
- `orders` — demo sales orders: customer, product, sales channel, amount, payment status, order date.
- `payment_verifications` — demo receipt submissions with AI-extracted fields (amount, reference, date), verification status (pending / verified / unmatched), and an image URL.

2. Security
- RLS enabled on both tables.
- This prototype has no sign-in: data is intentionally shared demo data, so policies allow anon + authenticated CRUD and are documented as such.
- Grants to anon + authenticated for SELECT/INSERT/UPDATE/DELETE (the app is demo, single-tenant).

3. Notes
- No real payment or social integrations. Rows are demo records and the UI labels them as such.
*/

CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_code text NOT NULL,
  customer_name text NOT NULL,
  product text NOT NULL,
  channel text NOT NULL CHECK (channel IN ('Instagram','WhatsApp','TikTok','Direct')),
  amount numeric(12,2) NOT NULL,
  payment_status text NOT NULL DEFAULT 'pending' CHECK (payment_status IN ('pending','verified','unmatched')),
  order_date date NOT NULL DEFAULT CURRENT_DATE,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS payment_verifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid REFERENCES orders(id) ON DELETE SET NULL,
  order_code text NOT NULL,
  customer_name text NOT NULL,
  receipt_url text,
  extracted_amount numeric(12,2),
  extracted_reference text,
  extracted_date date,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','verified','unmatched')),
  verified_by text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_orders_order_date ON orders (order_date DESC);
CREATE INDEX IF NOT EXISTS idx_orders_payment_status ON orders (payment_status);

ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE payment_verifications ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON orders TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON payment_verifications TO anon, authenticated;

DROP POLICY IF EXISTS "orders_select" ON orders;
CREATE POLICY "orders_select" ON orders FOR SELECT
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "orders_insert" ON orders;
CREATE POLICY "orders_insert" ON orders FOR INSERT
TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "orders_update" ON orders;
CREATE POLICY "orders_update" ON orders FOR UPDATE
TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "orders_delete" ON orders;
CREATE POLICY "orders_delete" ON orders FOR DELETE
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "verifications_select" ON payment_verifications;
CREATE POLICY "verifications_select" ON payment_verifications FOR SELECT
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "verifications_insert" ON payment_verifications;
CREATE POLICY "verifications_insert" ON payment_verifications FOR INSERT
TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "verifications_update" ON payment_verifications;
CREATE POLICY "verifications_update" ON payment_verifications FOR UPDATE
TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "verifications_delete" ON payment_verifications;
CREATE POLICY "verifications_delete" ON payment_verifications FOR DELETE
TO anon, authenticated USING (true);
