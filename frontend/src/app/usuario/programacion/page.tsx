'use client';
import ProgramacionForm from '@/components/ProgramacionForm';
import { nextWeekKeyFromNow } from '@/lib/week';

export default function Page() {
  const wk = nextWeekKeyFromNow();
  return (
    <main>
      <h1>Programar almuerzos</h1>
      <ProgramacionForm weekKey={wk} />
      <hr />
      <h2>Encuesta de satisfacción</h2>
      <Survey />
    </main>
  );
}

function Survey() {
  const submit = async (e: any) => {
    e.preventDefault();
    const data = {
      q1: e.target.q1.value,
      q2: e.target.q2.value,
      q3: e.target.q3.value,
      comments: e.target.comments.value,
    };
    const { api } = await import('@/lib/api');
    await api.post('/survey', data);
    alert('Gracias por tu feedback');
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
      <button>Enviar</button>
    </form>
  );
}