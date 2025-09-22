'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Dashboard() {
  const router = useRouter();
  useEffect(() => {
    const role = localStorage.getItem('role');
    if (role === 'usuario') router.replace('/usuario/programacion');
    else if (role === 'cliente') router.replace('/cliente/usuarios');
    else if (role === 'logistica') router.replace('/logistica/entregas');
    else router.replace('/admin/panel');
  }, [router]);
  return <p>Redirigiendo...</p>;
}