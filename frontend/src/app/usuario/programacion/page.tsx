'use client';
import RoleGate from '@/components/RoleGate';
import ProgramacionForm from '@/components/ProgramacionForm';
import { nextWeekKeyFromNow } from '@/lib/week';
import { api } from '@/lib/api';
import { useState } from 'react';

export default function Page() {
  const wk = nextWeekKeyFromNow();
  return (
    <RoleGate allow={['usuario']}>
      <main>
        <h1>Programar almuerzos</h1>
        <ProgramacionForm weekKey={wk} />
        <hr />
        <h2>Encuesta de satisfacción</h2>
        <Survey />
      </main>
    </RoleGate>
  );
}

function Survey() {
  const [busy, setBusy] = useState(false);
  const submit = async (e: any) => {
    e.preventDefault();
    setBusy(true);
    try {
      const data = {
        q1: e.target.q1.value,
        q2: e.target.q2.value,
        q3: e.target.q3.value,
        comments: e.target.comments.value,
      };
      await api.post('/survey', data);
      alert('Gracias por tu feedback');
      e.target.reset();
    } finally {
      setBusy(false);
    }
  };
  return (
    <form onSubmit={submit} style={{ display: 'grid', gap: 8, maxWidth: 420 }}>
      <label>¿Qué tal te pareció el almuerzo?
        <select name="q1" required>
          <option value="bueno">bueno</option><option value="regular">regular</option><option value="malo">malo</option>
        </select>
      </label>
      <label>¿Qué te pareció la presentación y empaque del almuerzo?
        <select name="q2" required>
          <option value="bueno">bueno</option><option value="regular">regular</option><option value="malo">malo</option>
        </select>
      </label>
      <label>¿Qué tal estuvo el tiempo de entrega?
        <select name="q3" required>
          <option value="bueno">bueno</option><option value="regular">regular</option><option value="malo">malo</option>
        </select>
      </label>
      <textarea name="comments" placeholder="Comentarios" />
      <button disabled={busy}>{busy ? 'Enviando...' : 'Enviar'}</button>
    </form>
  );
}