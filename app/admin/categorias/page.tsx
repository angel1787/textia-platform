"use client";

import { useState, useEffect, useCallback } from "react";
import {
  Plus, Pencil, Trash2, Eye, EyeOff, Save, X, Loader2, Lock,
  ArrowUp, ArrowDown, GripVertical
} from "lucide-react";

interface Category {
  id: string; slug: string; label: string; description: string;
  icon: string; color: string; gradient: string; order: number; visible: boolean;
}

const EMPTY_FORM = {
  slug: "", label: "", description: "", icon: "📁",
  color: "blue", gradient: "from-blue-500 to-indigo-600", visible: true,
};

const gradientPresets = [
  { value: "from-blue-500 to-indigo-600", label: "Azul" },
  { value: "from-red-500 to-orange-500", label: "Rojo" },
  { value: "from-emerald-500 to-teal-600", label: "Verde" },
  { value: "from-violet-500 to-purple-600", label: "Violeta" },
  { value: "from-amber-500 to-orange-600", label: "Ámbar" },
  { value: "from-pink-500 to-rose-600", label: "Rosa" },
];

function slugify(s: string) {
  return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, "").trim().replace(/\s+/g, "-");
}

export default function AdminCategoriesPage() {
  const [secret, setSecret] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [authError, setAuthError] = useState(false);

  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ msg: string; ok: boolean } | null>(null);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ ...EMPTY_FORM });

  useEffect(() => {
    const saved = localStorage.getItem("adminSecret");
    if (saved) setSecret(saved);
  }, []);

  function showToast(msg: string, ok = true) {
    setToast({ msg, ok });
    setTimeout(() => setToast(null), 3000);
  }

  const headers = useCallback(() => ({
    "Content-Type": "application/json",
    "x-admin-secret": secret,
  }), [secret]);

  async function fetchCategories() {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/categories", { headers: headers() });
      const data = await res.json();
      setCategories((data.categories || []).sort((a: Category, b: Category) => a.order - b.order));
    } finally {
      setLoading(false);
    }
  }

  async function handleAuth(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/admin/categories", { headers: { "x-admin-secret": secret } });
    if (res.ok) {
      localStorage.setItem("adminSecret", secret);
      setAuthenticated(true);
    } else {
      setAuthError(true);
    }
  }

  useEffect(() => { if (authenticated) fetchCategories(); }, [authenticated]);

  function openNew() {
    setEditingId(null);
    setForm({ ...EMPTY_FORM });
    setShowForm(true);
  }

  function openEdit(cat: Category) {
    setEditingId(cat.id);
    setForm({
      slug: cat.slug, label: cat.label, description: cat.description,
      icon: cat.icon, color: cat.color, gradient: cat.gradient, visible: cat.visible,
    });
    setShowForm(true);
  }

  async function handleSave() {
    if (!form.label.trim() || !form.description.trim()) {
      showToast("Nombre y descripción son obligatorios", false);
      return;
    }
    setSaving(true);
    try {
      const slug = form.slug || slugify(form.label);
      const isNew = !editingId;
      const url = isNew ? "/api/admin/categories" : `/api/admin/categories/${editingId}`;
      const res = await fetch(url, {
        method: isNew ? "POST" : "PUT",
        headers: headers(),
        body: JSON.stringify({ ...form, slug, order: isNew ? categories.length : undefined }),
      });
      if (!res.ok) {
        const d = await res.json().catch(() => ({}));
        showToast(d.error || "Error al guardar", false);
        return;
      }
      showToast(isNew ? "Categoría creada ✓" : "Categoría actualizada ✓");
      setShowForm(false);
      fetchCategories();
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string, label: string) {
    if (!confirm(`¿Eliminar "${label}"? Los artículos asociados quedarán sin categoría.`)) return;
    const res = await fetch(`/api/admin/categories/${id}`, { method: "DELETE", headers: headers() });
    if (res.ok) { showToast("Categoría eliminada"); fetchCategories(); }
    else showToast("Error al eliminar", false);
  }

  async function toggleVisible(cat: Category) {
    await fetch(`/api/admin/categories/${cat.id}`, { method: "PUT", headers: headers(), body: JSON.stringify({ visible: !cat.visible }) });
    fetchCategories();
  }

  async function reorder(idx: number, dir: -1 | 1) {
    const newOrder = [...categories];
    const target = idx + dir;
    if (target < 0 || target >= newOrder.length) return;
    [newOrder[idx], newOrder[target]] = [newOrder[target], newOrder[idx]];
    setCategories(newOrder);

    await Promise.all(
      newOrder.map((cat, i) =>
        fetch(`/api/admin/categories/${cat.id}`, { method: "PUT", headers: headers(), body: JSON.stringify({ order: i }) })
      )
    );
  }

  // ── Login ──
  if (!authenticated) {
    return (
      <main className="min-h-screen flex items-center justify-center px-4 bg-surface-50 dark:bg-surface-950">
        <div className="card w-full max-w-sm p-8">
          <div className="text-center mb-6">
            <div className="w-12 h-12 rounded-xl bg-brand-600 flex items-center justify-center mx-auto mb-3">
              <Lock size={22} className="text-white" />
            </div>
            <h1 className="font-display text-xl font-black text-surface-900 dark:text-white">Panel de Categorías</h1>
          </div>
          <form onSubmit={handleAuth} className="space-y-4">
            <input
              type="password"
              value={secret}
              onChange={(e) => setSecret(e.target.value)}
              className={`input-base ${authError ? "ring-2 ring-red-500 border-red-500" : ""}`}
              placeholder="Contraseña de administrador"
              autoFocus
            />
            {authError && <p className="text-xs text-red-500">Contraseña incorrecta</p>}
            <button type="submit" className="btn-primary w-full justify-center py-2.5">Acceder</button>
          </form>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-surface-50 dark:bg-surface-950 py-8 px-4">
      <div className="max-w-3xl mx-auto">

        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="font-display text-2xl font-black text-surface-900 dark:text-white">Categorías</h1>
            <p className="text-sm text-surface-400 mt-0.5">{categories.length} categorías · usa las flechas para ordenar</p>
          </div>
          <button onClick={openNew} className="btn-primary">
            <Plus size={16} /> Nueva categoría
          </button>
        </div>

        {/* Inline form */}
        {showForm && (
          <div className="card p-5 mb-6 border-brand-300 dark:border-brand-700">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-surface-900 dark:text-white">
                {editingId ? "Editar categoría" : "Nueva categoría"}
              </h2>
              <button onClick={() => setShowForm(false)} className="btn-ghost p-1.5"><X size={16} /></button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-xs font-semibold text-surface-600 dark:text-surface-400 mb-1">Nombre *</label>
                <input
                  value={form.label}
                  onChange={(e) => setForm((p) => ({ ...p, label: e.target.value, slug: editingId ? p.slug : slugify(e.target.value) }))}
                  placeholder="Escritura IA"
                  className="input-base"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-surface-600 dark:text-surface-400 mb-1">Slug (URL)</label>
                <input
                  value={form.slug}
                  onChange={(e) => setForm((p) => ({ ...p, slug: slugify(e.target.value) }))}
                  placeholder="escritura"
                  className="input-base font-mono text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-surface-600 dark:text-surface-400 mb-1">Icono (emoji)</label>
                <input
                  value={form.icon}
                  onChange={(e) => setForm((p) => ({ ...p, icon: e.target.value }))}
                  placeholder="✨"
                  className="input-base text-center text-xl"
                  maxLength={4}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-surface-600 dark:text-surface-400 mb-1">Color de gradiente</label>
                <select
                  value={form.gradient}
                  onChange={(e) => setForm((p) => ({ ...p, gradient: e.target.value }))}
                  className="input-base text-sm"
                >
                  {gradientPresets.map((g) => <option key={g.value} value={g.value}>{g.label}</option>)}
                </select>
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-xs font-semibold text-surface-600 dark:text-surface-400 mb-1">Descripción *</label>
              <textarea
                value={form.description}
                onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
                placeholder="Humaniza, parafrasea, resume y mejora cualquier texto con IA."
                className="textarea-base min-h-[60px]"
              />
            </div>

            <label className="flex items-center gap-2 mb-5 cursor-pointer">
              <input
                type="checkbox"
                checked={form.visible}
                onChange={(e) => setForm((p) => ({ ...p, visible: e.target.checked }))}
                className="w-4 h-4 rounded"
              />
              <span className="text-sm text-surface-700 dark:text-surface-300">Visible en la plataforma</span>
            </label>

            <div className="flex gap-2">
              <button onClick={handleSave} disabled={saving} className="btn-primary flex-1 justify-center">
                {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
                {editingId ? "Guardar cambios" : "Crear categoría"}
              </button>
              <button onClick={() => setShowForm(false)} className="btn-secondary">Cancelar</button>
            </div>
          </div>
        )}

        {/* List */}
        {loading ? (
          <div className="card p-8 flex justify-center"><Loader2 size={24} className="animate-spin text-brand-500" /></div>
        ) : categories.length === 0 ? (
          <div className="card p-10 text-center text-surface-400">
            <p className="mb-4">No hay categorías todavía</p>
            <button onClick={openNew} className="btn-secondary text-sm"><Plus size={14} /> Crear la primera</button>
          </div>
        ) : (
          <div className="space-y-2">
            {categories.map((cat, i) => (
              <div key={cat.id} className="card p-4 flex items-center gap-3">
                <div className="flex flex-col gap-0.5">
                  <button onClick={() => reorder(i, -1)} disabled={i === 0} className="text-surface-300 hover:text-surface-600 disabled:opacity-30 disabled:cursor-not-allowed">
                    <ArrowUp size={14} />
                  </button>
                  <button onClick={() => reorder(i, 1)} disabled={i === categories.length - 1} className="text-surface-300 hover:text-surface-600 disabled:opacity-30 disabled:cursor-not-allowed">
                    <ArrowDown size={14} />
                  </button>
                </div>

                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${cat.gradient} flex items-center justify-center text-lg flex-shrink-0`}>
                  {cat.icon}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-surface-900 dark:text-white">{cat.label}</h3>
                    <span className="text-xs text-surface-400 font-mono">/{cat.slug}</span>
                  </div>
                  <p className="text-sm text-surface-500 dark:text-surface-400 truncate">{cat.description}</p>
                </div>

                <div className="flex items-center gap-1 flex-shrink-0">
                  <button
                    onClick={() => toggleVisible(cat)}
                    title={cat.visible ? "Ocultar" : "Mostrar"}
                    className={`p-1.5 rounded-lg transition-colors ${cat.visible ? "text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40" : "text-surface-400 hover:bg-surface-100 dark:hover:bg-surface-800"}`}
                  >
                    {cat.visible ? <Eye size={14} /> : <EyeOff size={14} />}
                  </button>
                  <button onClick={() => openEdit(cat)} className="p-1.5 rounded-lg text-surface-400 hover:text-brand-600 hover:bg-brand-50 dark:hover:bg-brand-950/40 transition-colors">
                    <Pencil size={14} />
                  </button>
                  <button onClick={() => handleDelete(cat.id, cat.label)} className="p-1.5 rounded-lg text-surface-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {toast && (
        <div className={`fixed bottom-6 right-6 px-4 py-3 rounded-xl shadow-xl text-sm font-semibold text-white z-50 ${toast.ok ? "bg-emerald-600" : "bg-red-600"}`}>
          {toast.msg}
        </div>
      )}
    </main>
  );
}
