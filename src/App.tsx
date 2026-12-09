import { useCallback, useEffect, useState } from 'react';
import Layout, { type PageId } from '@/components/Layout';
import Dashboard from '@/pages/Dashboard';
import Messages from '@/pages/Messages';
import Orders from '@/pages/Orders';
import SmartLedger from '@/pages/SmartLedger';
import Reports from '@/pages/Reports';
import SocialWorkspace from '@/pages/SocialWorkspace';
import Plans from '@/pages/Plans';
import { Card } from '@/components/ui';
import { fetchOrders, type Order } from '@/lib/supabase';

function UtilityPage({ title, description }: { title: string; description: string }) {
  return (
    <div className="creator-panel p-8">
      <p className="text-xs font-semibold uppercase tracking-[.18em] text-[#7040d8]">CreatorHub workspace</p>
      <h1 className="mt-3 text-2xl font-bold text-[#111553]">{title}</h1>
      <p className="mt-2 max-w-lg text-sm leading-6 text-[#51548f]">{description}</p>
      <Card className="mt-6 border-[#e4dafa] bg-[#f9f7ff] p-4 shadow-none">
        <p className="text-sm font-medium text-[#111553]">This area is ready for your connected creator workflows.</p>
        <p className="mt-1 text-xs text-[#63659b]">Use the sidebar to move between your dashboard, conversations, analytics and orders.</p>
      </Card>
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState<PageId>('dashboard');
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setError(null);
    try {
      const orderRows = await fetchOrders();
      setOrders(orderRows);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Something went wrong loading your workspace.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <Layout page={page} onNavigate={setPage}>
      {page === 'dashboard' && <Dashboard orders={orders} loading={loading} error={error} />}
      {page === 'messages' && <Messages />}
      {page === 'accounts' && <SocialWorkspace orders={orders} />}
      {page === 'excel' && <SmartLedger orders={orders} error={error} />}
      {page === 'products' && <Plans />}
      {page === 'analytics' && <Reports orders={orders} error={error} />}
      {page === 'orders' && <Orders orders={orders} loading={loading} error={error} onCreated={(order) => setOrders((current) => [order, ...current])} />}
      {page === 'settings' && <UtilityPage title="Settings" description="Manage your CreatorHub preferences, workspace details and connected creator tools." />}
      {page === 'help' && <UtilityPage title="Help Center" description="Find guidance for selling products, organizing messages and growing your creator business." />}
    </Layout>
  );
}
