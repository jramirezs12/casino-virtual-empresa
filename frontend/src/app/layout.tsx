import React from 'react';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <nav style={{ padding: 12, borderBottom: '1px solid #eee' }}>
          <a href="/login">Login</a> | <a href="/dashboard">Dashboard</a>
        </nav>
        <div style={{ padding: 16 }}>{children}</div>
      </body>
    </html>
  );
}