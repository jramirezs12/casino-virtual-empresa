'use client';
import { useEffect, useMemo, useState } from 'react';
import { api } from '@/lib/api';
import { getWeekDatesFromWeekKey } from '@/lib/week';

type Product = { _id: string; code: string; name: string; enabled: boolean; photoUrl?: string };

export default function ProgramacionForm({ weekKey }: { weekKey: string }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [dates, setDates] = useState<string[]>([]);
  const [selections, setSelections] = useState<Record<string, string>>({});
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);

  const enabledProducts = useMemo(
    () => products.filter(p => p.enabled),
    [products]
  );

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const { data: prods } = await api.get('/products');
        setProducts(prods || []);
        const weekDates = getWeekDatesFromWeekKey(weekKey);
        setDates(weekDates);

        // Prefill si hay programación guardada
        const { data: existing } = await api.get(`/orders/me/${weekKey}`).catch(() => ({ data: null }));
        if (existing?.days?.length) {
          const map: Record<string, string> = {};
          for (const d of existing.days) map[d.date] = d.productId;
          setSelections(map);
        }
      } finally {
        setLoading(false);
      }
    })();
  }, [weekKey]);

  const countSelected = Object.values(selections).filter(Boolean).length;

  const save = async () => {
    const days = Object.entries(selections)
      .filter(([, pid]) => !!pid)
      .map(([date, productId]) => ({ date, productId }));
    if (days.length > 6) {
      alert('Máximo 6 días');
      return;
    }
    try {
      await api.post('/orders/me/upsert', { weekKey, days });
      setMessage('Tus selecciones fueron registradas y enviaremos confirmación por email.');
    } catch (e: any) {
      alert(e?.response?.data?.message || 'Error guardando la programación');
    }
  };

  if (loading) return <p>Cargando...</p>;

  return (
    <section>
      <h2>Semana {weekKey} (máximo 6 días)</h2>
      <p>Seleccionados: {countSelected}/6</p>
      <div>
        {dates.map((date) => (
          <div key={date} style={{ display: 'flex', gap: 8, marginBottom: 8, alignItems: 'center' }}>
            <span style={{ width: 110 }}>{date}</span>
            <select
              value={selections[date] || ''}
              onChange={(e) => setSelections((s) => ({ ...s, [date]: e.target.value }))}
            >
              <option value="">Descanso</option>
              {enabledProducts.map((p) => (
                <option key={p._id} value={p._id}>
                  {p.code} - {p.name}
                </option>
              ))}
            </select>
            {selections[date] && (
              <button onClick={() => setSelections((s) => ({ ...s, [date]: '' }))}>Quitar</button>
            )}
          </div>
        ))}
      </div>
      <button onClick={save} disabled={countSelected > 6}>Guardar selección</button>
      {message && <p style={{ color: 'green' }}>{message}</p>}
    </section>
  );
}