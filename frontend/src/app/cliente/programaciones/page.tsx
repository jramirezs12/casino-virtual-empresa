'use client';
import RoleGate from '@/components/RoleGate';
import { useEffect, useState } from 'react';
import { api } from '@/lib/api';

export default function ProgramacionesPage() {
  return (
    <RoleGate allow={['cliente','admin']}>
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

  return (
    <main>
      <h1>Programaciones por semana</h1>
      <input placeholder="YYYY-WW" value={weekKey} onChange={e=>setWeekKey(e.target.value)} />
      <button onClick={load}>Cargar</button>
      <ul>
        {orders.map(o => (
          <li key={o._id}>{o.userId} - {o.weekKey} - días: {o.days?.length}</li>
        ))}
      </ul>
    </main>
  );
}