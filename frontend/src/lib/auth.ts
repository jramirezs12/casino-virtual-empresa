export type Role = 'usuario' | 'cliente' | 'logistica' | 'admin';

export const auth = {
  get token() {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem('token');
  },
  setSession(token: string, role: Role) {
    localStorage.setItem('token', token);
    localStorage.setItem('role', role);
  },
  clear() {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
  },
  getRole(): Role | null {
    if (typeof window === 'undefined') return null;
    return (localStorage.getItem('role') as Role) || null;
  },
};