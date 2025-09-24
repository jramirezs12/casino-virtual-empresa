'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api';
import { auth } from '@/lib/auth';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();
  const onSubmit = async (e: any) => {
    e.preventDefault();
    try {
      const { data } = await api.post('/auth/login', { email, password });
      auth.setSession(data.token, data.role);
      if (data.role === 'usuario') router.push('/usuario/programacion');
      else if (data.role === 'cliente') router.push('/cliente/usuarios');
      else if (data.role === 'logistica') router.push('/logistica/entregas');
      else router.push('/cliente/programaciones');
    } catch (e: any) {
      alert(e?.response?.data?.message || 'Credenciales inválidas');
    }
  };
  return (
    <main className="p-8 max-w-sm mx-auto">
      <h1>Ingresar</h1>
      <form onSubmit={onSubmit} style={{ display: 'grid', gap: 8 }}>
        <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input placeholder="Clave" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button>Entrar</button>
      </form>
    </main>
  );
}