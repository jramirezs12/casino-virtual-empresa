'use client';
import RoleGate from '@/components/RoleGate';
import { useEffect, useState } from 'react';
import { api } from '@/lib/api';

export default function EntregasPage() {
  return (
    <RoleGate allow={['logistica','cliente','admin']}>
      <Inner />
    </RoleGate>
  );
}

function Inner() {
  const [weekKey, setWeekKey] = useState('');
  const [orders, setOrders] = useState<any[]>([]);
  const load = async () => {
    if (!weekKey) return;
    const { data } = await api.get(`/orders/company/${weekKey}`);
    setOrders(data || []);
  };
  useEffect(() => { if (weekKey) load(); }, [weekKey]);

  const toggle = async (userId: string, date: string, delivered: boolean) => {
    await api.post('/logistics/delivered', { userId, weekKey, date, delivered });
    await load();
  };

  return (
    <main>
      <h1>Entregas</h1>
      <input placeholder="YYYY-WW" value={weekKey} onChange={e=>setWeekKey(e.target.value)} />
      <button onClick={load}>Cargar</button>
      {orders.map(o => (
        <div key={o._id} style={{ border: '1px solid #eee', margin: 8, padding: 8 }}>
          <h4>Usuario: {o.userId}</h4>
          <ul>
            {o.days?.map((d: any) => (
              <li key={d.date}>
                {d.date} - {d.delivered ? 'Entregado' : 'Pendiente'}{' '}
                <button onClick={() => toggle(o.userId, d.date, !d.delivered)}>{d.delivered ? 'Revertir' : 'Marcar entregado'}</button>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </main>
  );
}