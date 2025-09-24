# Frontend — Casino Virtual Empresa

Stack:
- Next.js (App Router) + TypeScript
- Axios para API calls
- Role-based UI (usuario, cliente, logistica, admin)
- Protección simple por token y validación de rol en cliente

Requisitos:
- Node 18+
- Variables de entorno:
  - NEXT_PUBLIC_API_BASE_URL (ej. http://localhost:4000)

Instalación:
```bash
cd frontend
npm i
cp .env.example .env.local
# edita NEXT_PUBLIC_API_BASE_URL si es necesario
npm run dev
```

Convenciones:
- weekKey: "YYYY-WW" (ISO, semana empieza lunes), igual que en el backend
- La programación de la "próxima semana" se bloquea el sábado a las 00:00 (según timezone empresa). El frontend muestra/usa `nextWeekKeyFromNow()` por defecto para el formulario del Usuario.

Rutas principales:
- /login
- /usuario/programacion
- /cliente/usuarios
- /cliente/productos
- /cliente/programaciones
- /logistica/entregas

Notas:
- El header muestra el rol activo y botón de cerrar sesión.
- Se asume que empresas, productos y usuarios base ya existen. El Cliente puede crear empleados desde la UI.