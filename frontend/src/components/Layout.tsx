'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { auth } from '@/lib/auth';
import { useEffect, useState } from 'react';

export default function Layout({ children }: { children: React.ReactNode }) {
  const [role, setRole] = useState<string | null>(null);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    setRole(auth.getRole());
  }, [pathname]);

  const logout = () => {
    auth.clear();
    router.push('/login');
  };

  return (
    <div>
      <header style={{ display: 'flex', gap: 16, padding: 12, borderBottom: '1px solid #eee' }}>
        <strong>Casino Virtual</strong>
        <nav style={{ display: 'flex', gap: 12 }}>
          {!role && <Link href="/login">Login</Link>}
          {role === 'usuario' && <Link href="/usuario/programacion">Mi programación</Link>}
          {role === 'cliente' && <>
            <Link href="/cliente/usuarios">Usuarios</Link>
            <Link href="/cliente/productos">Productos</Link>
            <Link href="/cliente/programaciones">Programaciones</Link>
          </>}
          {role === 'logistica' && <Link href="/logistica/entregas">Entregas</Link>}
          {role === 'admin' && <>
            <Link href="/cliente/usuarios">Usuarios (admin)</Link>
            <Link href="/cliente/productos">Productos (admin)</Link>
            <Link href="/cliente/programaciones">Programaciones (admin)</Link>
          </>}
        </nav>
        <div style={{ marginLeft: 'auto' }}>
          {role ? (
            <>
              <span style={{ marginRight: 12 }}>Rol: {role}</span>
              <button onClick={logout}>Cerrar sesión</button>
            </>
          ) : <span>Invitado</span>}
        </div>
      </header>
      <main style={{ padding: 16 }}>
        {children}
      </main>
    </div>
  );
}