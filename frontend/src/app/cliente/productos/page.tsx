'use client';
import RoleGate from '@/components/RoleGate';
import { useEffect, useRef, useState } from 'react';
import { api } from '@/lib/api';

type Product = { _id: string; code: string; name: string; description?: string; enabled: boolean; photoUrl?: string };

export default function ProductosPage() {
  return (
    <RoleGate allow={['cliente','admin']}>
      <ProductosInner />
    </RoleGate>
  );
}

function ProductosInner() {
  const [products, setProducts] = useState<Product[]>([]);
  const [form, setForm] = useState({ code: '', name: '', description: '', enabled: true });
  const fileInputs = useRef<Record<string, HTMLInputElement | null>>({});

  const load = async () => {
    const { data } = await api.get('/products');
    setProducts(data || []);
  };
  useEffect(() => { load(); }, []);

  const create = async () => {
    await api.post('/products', form);
    setForm({ code: '', name: '', description: '', enabled: true });
    await load();
  };

  const update = async (id: string, patch: Partial<Product>) => {
    await api.patch(`/products/${id}`, patch);
    await load();
  };

  const remove = async (id: string) => {
    if (!confirm('¿Eliminar producto?')) return;
    await api.delete(`/products/${id}`);
    await load();
  };

  const uploadPhoto = async (id: string) => {
    const input = fileInputs.current[id];
    if (!input || !input.files || input.files.length === 0) return;
    const fd = new FormData();
    fd.append('file', input.files[0]);
    await api.post(`/products/${id}/photo`, fd, { headers: { 'Content-Type': 'multipart/form-data' } });
    input.value = '';
    await load();
  };

  return (
    <main>
      <h1>Productos</h1>
      <div style={{ display: 'grid', gap: 6, maxWidth: 480 }}>
        <input placeholder="Código (ej: 01)" value={form.code} onChange={e=>setForm({...form, code: e.target.value})} />
        <input placeholder="Nombre" value={form.name} onChange={e=>setForm({...form, name: e.target.value})} />
        <input placeholder="Descripción" value={form.description} onChange={e=>setForm({...form, description: e.target.value})} />
        <label style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <input type="checkbox" checked={form.enabled} onChange={e=>setForm({...form, enabled: e.target.checked})} />
          Habilitado
        </label>
        <button onClick={create}>Crear</button>
      </div>

      <h2>Listado</h2>
      <div style={{ display: 'grid', gap: 8 }}>
        {products.map(p => (
          <div key={p._id} style={{ border: '1px solid #eee', padding: 8, display: 'grid', gap: 6 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <strong>{p.code}</strong>
              <input defaultValue={p.name} onBlur={e=>update(p._id, { name: e.target.value })} />
              <label style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                <input type="checkbox" checked={p.enabled} onChange={e=>update(p._id, { enabled: e.target.checked })} />
                Habilitado
              </label>
              <button onClick={() => remove(p._id)} style={{ marginLeft: 'auto' }}>Eliminar</button>
            </div>
            <input defaultValue={p.description || ''} placeholder="Descripción" onBlur={e=>update(p._id, { description: e.target.value })} />
            <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              {p.photoUrl ? <img src={p.photoUrl} alt={p.name} style={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 6 }} /> : <span>Sin foto</span>}
              <input type="file" ref={el => (fileInputs.current[p._id] = el)} />
              <button onClick={() => uploadPhoto(p._id)}>Subir foto</button>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}