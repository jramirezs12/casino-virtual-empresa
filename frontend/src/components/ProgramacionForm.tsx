'use client';
import { useEffect, useState } from 'react';
import { api } from '@/lib/api';

type Product = { _id: string; name: string };
export default function ProgramacionForm({ weekKey }: { weekKey: string }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [dates, setDates] = useState<string[]>([]);
  const [selections, setSelections] = useState<Record<string, string>>({});
  const [message, setMessage] = useState('');

  useEffect(() => {
    (async () => {
      const { data: prods } = await api.get('/products');
      setProducts(prods || []);
      // El backend retornará el order con fechas exactas; aquí simplificamos generando 7 días próximos a modo demo
      const today = new Date();
      const nextMonday = new Date(today);
      nextMonday.setDate(today.getDate() + ((8 - today.getDay()) % 7 || 7)); // próximo lunes
      const arr = Array.from({ length: 7 }).map((_, i) => {
        const d = new Date(nextMonday);
        d.setDate(nextMonday.getDate() + i);
        return d.toISOString().slice(0, 10);
      });
      setDates(arr);
    })();
  }, []);

  const countSelected = Object.values(selections).filter(Boolean).length;

  const save = async () => {
    const days = Object.entries(selections)
      .filter(([, pid]) => !!pid)
      .map(([date, productId]) => ({ date, productId }));
    await api.post('/orders/me/upsert', { weekKey, days });
    setMessage('Tus selecciones fueron registradas y enviaremos confirmación por email.');
  };

  return (
    <section>
      <h2>Semana {weekKey} (máximo 6 días)</h2>
      <p>Seleccionados: {countSelected}/6</p>
      <div>
        {dates.map((date) => (
          <div key={date} style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
            <span style={{ width: 110 }}>{date}</span>
            <select
              value={selections[date] || ''}
              onChange={(e) =>
                setSelections((s) => ({ ...s, [date]: e.target.value }))
              }
              disabled={countSelected >= 6 && !selections[date]}
            >
              <option value="">Descanso</option>
              {products.map((p) => (
                <option key={p._id} value={p._id}>{p.name}</option>
              ))}
            </select>
          </div>
        ))}
      </div>
      <button onClick={save} disabled={countSelected === 0 || countSelected > 6}>Guardar</button>
      {message && <p>{message}</p>}
    </section>
  );
}