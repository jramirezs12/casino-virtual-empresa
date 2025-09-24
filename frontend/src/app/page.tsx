'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { auth } from '@/lib/auth';

export default function Home() {
  const router = useRouter();
  useEffect(() => {
    const role = auth.getRole();
    if (!auth.token || !role) {
      router.replace('/login');
      return;
    }
    if (role === 'usuario') router.replace('/usuario/programacion');
    else if (role === 'cliente') router.replace('/cliente/usuarios');
    else if (role === 'logistica') router.replace('/logistica/entregas');
    else router.replace('/cliente/programaciones');
  }, [router]);
  return null;
}