'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { auth, Role } from '@/lib/auth';

export default function RoleGate({ allow, children }: { allow: Role[]; children: React.ReactNode }) {
  const router = useRouter();
  useEffect(() => {
    const token = auth.token;
    const role = auth.getRole();
    if (!token || !role || !allow.includes(role)) {
      router.push('/login');
    }
  }, [router, allow]);
  return <>{children}</>;
}