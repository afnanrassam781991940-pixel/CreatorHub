import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Order = {
  id: string;
  order_code: string;
  customer_name: string;
  product: string;
  channel: 'Instagram' | 'WhatsApp' | 'TikTok' | 'Direct';
  amount: number;
  payment_status: 'pending' | 'verified' | 'unmatched';
  order_date: string;
  created_at?: string;
};

export type PaymentVerification = {
  id: string;
  order_id: string | null;
  order_code: string;
  customer_name: string;
  receipt_url: string | null;
  extracted_amount: number | null;
  extracted_reference: string | null;
  extracted_date: string | null;
  status: 'pending' | 'verified' | 'unmatched';
  verified_by: string | null;
  created_at?: string;
};

export const CHANNELS = ['Instagram', 'WhatsApp', 'TikTok', 'Direct'] as const;
export type Channel = (typeof CHANNELS)[number];

export async function fetchOrders(): Promise<Order[]> {
  const { data, error } = await supabase
    .from('orders')
    .select('*')
    .order('order_date', { ascending: false });
  if (error) throw error;
  return (data ?? []) as Order[];
}

export async function createOrder(input: Omit<Order, 'id' | 'created_at'>): Promise<Order> {
  const { data, error } = await supabase.from('orders').insert(input).select().single();
  if (error) throw error;
  return data as Order;
}

export async function fetchVerifications(): Promise<PaymentVerification[]> {
  const { data, error } = await supabase
    .from('payment_verifications')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return (data ?? []) as PaymentVerification[];
}

export async function updateVerificationStatus(
  id: string,
  status: 'pending' | 'verified' | 'unmatched',
  verifiedBy: string | null
): Promise<void> {
  const { error } = await supabase
    .from('payment_verifications')
    .update({ status, verified_by: verifiedBy })
    .eq('id', id);
  if (error) throw error;
}
