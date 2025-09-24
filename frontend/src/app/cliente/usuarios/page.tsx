'use client';
import RoleGate from '@/components/RoleGate';
import { useEffect, useState } from 'react';
import { api } from '@/lib/api';

export default function ClienteUsuariosPage() {
  return (
    <RoleGate allow={['cliente','admin']}>
      <UsuariosInner />
    </RoleGate>
  );
}

function UsuariosInner() {
  const [users, setUsers] = useState<any[]>([]);
  const [form, setForm] = useState({ fullName: '', documentId: '', email: '', password: '' });

  const load = async () => {
    const { data } = await api.get('/users');
    setUsers(data || []);
  };
  useEffect(() => { load(); }, []);

  const create = async () => {
    await api.post('/auth/register', { ...form, role: 'usuario' });
    setForm({ fullName: '', documentId: '', email: '', password: '' });
    await load();
  };

  const disable = async (id: string) => {
    await api.patch(`/users/${id}`, { active: false });
    await load();
  };

  return (
    <main>
      <h1>Usuarios (empleados)</h1>
      <div style={{ display: 'grid', gap: 6, maxWidth: 420 }}>
        <input placeholder="Nombre" value={form.fullName} onChange={e=>setForm({...form, fullName: e.target.value})} />
        <input placeholder="Documento" value={form.documentId} onChange={e=>setForm({...form, documentId: e.target.value})} />
        <input placeholder="Email" value={form.email} onChange={e=>setForm({...form, email: e.target.value})} />
        <input placeholder="Clave" type="password" value={form.password} onChange={e=>setForm({...form, password: e.target.value})} />
        <button onClick={create}>Crear</button>
      </div>
      <h2>Listado</h2>
      <ul>
        {users.map(u => (
          <li key={u._id}>{u.fullName} - {u.email} - <button onClick={() => disable(u._id)}>Deshabilitar</button></li>
        ))}
      </ul>
      <hr />
      <CSVDownloader />
    </main>
  );
}

function CSVDownloader() {
  const [weekKey, setWeekKey] = useState('');
  const [url, setUrl] = useState<string | null>(null);
  const get = async () => {
    const { data } = await api.get(`/reports/company/${weekKey}`);
    setUrl(data.url);
  };
  return (
    <section>
      <h2>Descargar CSV por semana</h2>
      <input placeholder="YYYY-WW" value={weekKey} onChange={e=>setWeekKey(e.target.value)} />
      <button onClick={get}>Obtener enlace</button>
      {url ? <p><a href={url} target="_blank">Descargar CSV</a></p> : <p>Disponible después del sábado 00:00</p>}
    </section>
  );
}