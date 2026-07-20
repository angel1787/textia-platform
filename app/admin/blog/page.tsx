"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import {
  Plus, Pencil, Trash2, Eye, EyeOff, Star, StarOff, Save,
  ChevronLeft, Loader2, Globe, Lock, Check, Clock,
  Bold, Italic, Link2, List, Heading2, Heading3, Code,
  Quote, Minus, SplitSquareHorizontal, FileText, LayoutList,
  AlertCircle, CheckCircle2, Languages, Trash
} from "lucide-react";

/* ────────────────────────────────────────────────────────────── */
/* Types                                                          */
/* ────────────────────────────────────────────────────────────── */
interface Category { id: string; slug: string; label: string; icon: string }
interface Post {
  id: string; slug: string; title: string; excerpt: string; content: string;
  categoryId: string | null; category: Category | null;
  toolSlug: string | null; toolLabel: string | null;
  metaTitle: string | null; metaDescription: string | null;
  published: boolean; featured: boolean; publishAt: string | null;
  readTime: string; createdAt: string;
}
type View = "list" | "editor";
type EditorTab = "write" | "preview";

const NON_ES_LOCALES: { code: string; label: string }[] = [
  { code: "en", label: "English" },
  { code: "fr", label: "Français" },
  { code: "de", label: "Deutsch" },
  { code: "it", label: "Italiano" },
  { code: "pt", label: "Português" },
  { code: "tr", label: "Türkçe" },
  { code: "ko", label: "한국어" },
  { code: "zh", label: "简体中文" },
  { code: "ja", label: "日本語" },
];

const EMPTY_TRANSLATION = {
  slug: "", title: "", excerpt: "", content: "", metaTitle: "", metaDescription: "",
};

const EMPTY_FORM = {
  title: "", excerpt: "", content: "", categoryId: "",
  toolSlug: "", toolLabel: "", metaTitle: "", metaDescription: "",
  published: false, featured: false, publishAt: "",
};

/* ────────────────────────────────────────────────────────────── */
/* Markdown preview renderer                                      */
/* ────────────────────────────────────────────────────────────── */
function renderMarkdown(md: string): string {
  return md
    .replace(/```([\w]*)\n([\s\S]*?)```/g, "<pre><code>$2</code></pre>")
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/^### (.+)$/gm, "<h3>$1</h3>")
    .replace(/^## (.+)$/gm, "<h2>$1</h2>")
    .replace(/^# (.+)$/gm, "<h1>$1</h1>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="text-blue-600 underline">$1</a>')
    .replace(/^> (.+)$/gm, "<blockquote>$1</blockquote>")
    .replace(/^---$/gm, "<hr/>")
    .replace(/^- (.+)$/gm, "<li>$1</li>")
    .replace(/(<li>.*<\/li>\n?)+/gs, m => `<ul>${m}</ul>`)
    .replace(/^\d+\. (.+)$/gm, "<li>$1</li>")
    .replace(/^(?!<[hublHUBL]|<hr|<pre|<blockquote)(.+)$/gm, l => l.trim() ? `<p>${l}</p>` : "");
}

/* ────────────────────────────────────────────────────────────── */
/* Category color helper                                          */
/* ────────────────────────────────────────────────────────────── */
const CAT_COLORS = [
  "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300",
  "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300",
  "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300",
  "bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300",
  "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300",
];
function catColor(slug: string) {
  let h = 0; for (const c of slug) h = c.charCodeAt(0) + ((h << 5) - h);
  return CAT_COLORS[Math.abs(h) % CAT_COLORS.length];
}

/* ────────────────────────────────────────────────────────────── */
/* Toolbar button helper                                          */
/* ────────────────────────────────────────────────────────────── */
interface ToolbarBtnProps { icon: React.ReactNode; label: string; onClick: () => void }
function ToolbarBtn({ icon, label, onClick }: ToolbarBtnProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={label}
      className="p-1.5 rounded-lg text-surface-500 dark:text-surface-400 hover:text-surface-900 dark:hover:text-white hover:bg-surface-100 dark:hover:bg-surface-700 transition-colors"
    >
      {icon}
    </button>
  );
}

/* ────────────────────────────────────────────────────────────── */
/* Translation panel — edición de una traducción (idioma ≠ es)    */
/* ────────────────────────────────────────────────────────────── */
interface TranslationPanelProps {
  locale: string;
  localeLabel: string;
  form: { slug: string; title: string; excerpt: string; content: string; metaTitle: string; metaDescription: string };
  setForm: React.Dispatch<React.SetStateAction<TranslationPanelProps["form"]>>;
  loading: boolean;
  saving: boolean;
  exists: boolean;
  onSave: () => void;
  onDelete: () => void;
  originalTitle: string;
}
function TranslationPanel({
  locale, localeLabel, form, setForm, loading, saving, exists, onSave, onDelete, originalTitle,
}: TranslationPanelProps) {
  function upd(k: keyof TranslationPanelProps["form"], v: string) {
    setForm((p) => ({ ...p, [k]: v }));
  }

  if (loading) {
    return (
      <div className="card p-10 flex items-center justify-center text-surface-400">
        <Loader2 size={20} className="animate-spin mr-2" /> Cargando traducción…
      </div>
    );
  }

  return (
    <div className="card p-6 space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div>
          <h2 className="font-display font-bold text-surface-900 dark:text-white">
            Traducción — {localeLabel}
          </h2>
          <p className="text-xs text-surface-400">
            Artículo original: <span className="italic">{originalTitle}</span>
          </p>
        </div>
        <div className="flex items-center gap-2">
          {exists && (
            <button onClick={onDelete} className="text-xs px-3 py-1.5 rounded-lg border border-red-200 dark:border-red-900 text-red-600 dark:text-red-400 flex items-center gap-1.5">
              <Trash size={13} /> Eliminar traducción
            </button>
          )}
          <button onClick={onSave} disabled={saving} className="btn-primary text-sm py-1.5 px-4">
            {saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
            {saving ? "Guardando…" : "Guardar traducción"}
          </button>
        </div>
      </div>

      {!exists && (
        <p className="text-xs text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-lg px-3 py-2">
          Todavía no existe traducción a {localeLabel}. Mientras tanto, este artículo se muestra en español a los visitantes de ese idioma.
        </p>
      )}

      <div>
        <label className="block text-xs font-semibold text-surface-500 dark:text-surface-400 mb-1.5">Título</label>
        <input value={form.title} onChange={(e) => upd("title", e.target.value)} className="input-base text-base font-semibold" placeholder="Título traducido" />
      </div>

      <div>
        <label className="block text-xs font-semibold text-surface-500 dark:text-surface-400 mb-1.5">
          Slug (URL) — déjalo vacío para generarlo solo a partir del título
        </label>
        <input value={form.slug} onChange={(e) => upd("slug", e.target.value)} className="input-base text-sm font-mono" placeholder="mi-articulo-en-ingles" />
      </div>

      <div>
        <label className="block text-xs font-semibold text-surface-500 dark:text-surface-400 mb-1.5">Extracto</label>
        <textarea value={form.excerpt} onChange={(e) => upd("excerpt", e.target.value)} rows={2} className="input-base text-sm" placeholder="Resumen corto para el listado del blog" />
      </div>

      <div>
        <label className="block text-xs font-semibold text-surface-500 dark:text-surface-400 mb-1.5">Contenido (Markdown)</label>
        <textarea
          value={form.content}
          onChange={(e) => upd("content", e.target.value)}
          rows={18}
          className="input-base text-sm font-mono leading-relaxed"
          placeholder="Contenido completo del artículo, en Markdown"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-surface-500 dark:text-surface-400 mb-1.5">Meta título (SEO)</label>
          <input value={form.metaTitle} onChange={(e) => upd("metaTitle", e.target.value)} className="input-base text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-surface-500 dark:text-surface-400 mb-1.5">Meta descripción (SEO)</label>
          <input value={form.metaDescription} onChange={(e) => upd("metaDescription", e.target.value)} className="input-base text-sm" />
        </div>
      </div>
    </div>
  );
}

/* ────────────────────────────────────────────────────────────── */
/* Main component                                                 */
/* ────────────────────────────────────────────────────────────── */
export default function AdminBlogPage() {
  const [secret, setSecret] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [authError, setAuthError] = useState(false);

  const [posts, setPosts] = useState<Post[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ msg: string; ok: boolean } | null>(null);

  const [view, setView] = useState<View>("list");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({ ...EMPTY_FORM });
  const [editorTab, setEditorTab] = useState<EditorTab>("write");
  const [filterCat, setFilterCat] = useState("all");
  const [searchQ, setSearchQ] = useState("");

  // ── Traducciones (i18n) ──
  const [activeLocale, setActiveLocale] = useState<string>("es");
  const [translationForm, setTranslationForm] = useState({ ...EMPTY_TRANSLATION });
  const [translationExists, setTranslationExists] = useState(false);
  const [translationLoading, setTranslationLoading] = useState(false);
  const [translationSaving, setTranslationSaving] = useState(false);
  const [translatedLocales, setTranslatedLocales] = useState<Set<string>>(new Set());

  async function loadTranslationsSummary(postId: string) {
    const r = await fetch(`/api/blog/${postId}/translations`, { headers: hdrs() });
    if (!r.ok) return;
    const d = await r.json();
    setTranslatedLocales(new Set((d.translations || []).map((t: any) => t.locale)));
  }

  async function loadTranslation(postId: string, locale: string) {
    setTranslationLoading(true);
    try {
      const r = await fetch(`/api/blog/${postId}/translations/${locale}`, { headers: hdrs() });
      const d = await r.json();
      if (d.translation) {
        setTranslationForm({
          slug: d.translation.slug, title: d.translation.title, excerpt: d.translation.excerpt,
          content: d.translation.content, metaTitle: d.translation.metaTitle || "",
          metaDescription: d.translation.metaDescription || "",
        });
        setTranslationExists(true);
      } else {
        setTranslationForm({ ...EMPTY_TRANSLATION });
        setTranslationExists(false);
      }
    } finally {
      setTranslationLoading(false);
    }
  }

  function selectLocale(locale: string) {
    setActiveLocale(locale);
    if (locale !== "es" && editingId) void loadTranslation(editingId, locale);
  }

  async function handleSaveTranslation() {
    if (!editingId) return;
    if (!translationForm.title.trim() || !translationForm.excerpt.trim() || !translationForm.content.trim()) {
      showToast("Título, extracto y contenido son obligatorios en la traducción", false);
      return;
    }
    setTranslationSaving(true);
    try {
      const r = await fetch(`/api/blog/${editingId}/translations/${activeLocale}`, {
        method: "PUT", headers: hdrs(), body: JSON.stringify(translationForm),
      });
      const d = await r.json();
      if (!r.ok) { showToast(d.error || "Error al guardar la traducción", false); return; }
      showToast("Traducción guardada ✓");
      setTranslationExists(true);
      void loadTranslationsSummary(editingId);
    } finally {
      setTranslationSaving(false);
    }
  }

  async function handleDeleteTranslation() {
    if (!editingId) return;
    if (!confirm("¿Eliminar esta traducción? El artículo volverá a mostrarse en español para este idioma.")) return;
    await fetch(`/api/blog/${editingId}/translations/${activeLocale}`, { method: "DELETE", headers: hdrs() });
    setTranslationForm({ ...EMPTY_TRANSLATION });
    setTranslationExists(false);
    showToast("Traducción eliminada");
    void loadTranslationsSummary(editingId);
  }

  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const s = localStorage.getItem("adminSecret");
    if (s) setSecret(s);
  }, []);

  function showToast(msg: string, ok = true) {
    setToast({ msg, ok });
    setTimeout(() => setToast(null), 3500);
  }

  const hdrs = useCallback(() => ({
    "Content-Type": "application/json",
    "x-admin-secret": secret,
  }), [secret]);

  async function fetchAll() {
    setLoading(true);
    try {
      const [pr, cr] = await Promise.all([
        fetch("/api/blog", { headers: hdrs() }),
        fetch("/api/admin/categories", { headers: hdrs() }),
      ]);
      const pd = await pr.json(); const cd = await cr.json();
      setPosts(pd.posts || []); setCategories(cd.categories || []);
    } finally { setLoading(false); }
  }

  async function handleAuth(e: React.FormEvent) {
    e.preventDefault();
    const r = await fetch("/api/blog", { headers: { "x-admin-secret": secret } });
    if (r.ok) { localStorage.setItem("adminSecret", secret); setAuthenticated(true); }
    else setAuthError(true);
  }

  useEffect(() => { if (authenticated) fetchAll(); }, [authenticated]);

  function upd(k: string, v: unknown) { setForm(p => ({ ...p, [k]: v })); }

  function openNew() {
    setEditingId(null);
    setForm({ ...EMPTY_FORM, categoryId: categories[0]?.id || "" });
    setEditorTab("write");
    setActiveLocale("es");
    setTranslatedLocales(new Set());
    setView("editor");
  }

  function openEdit(post: Post) {
    setEditingId(post.id);
    setForm({
      title: post.title, excerpt: post.excerpt, content: post.content,
      categoryId: post.categoryId || "",
      toolSlug: post.toolSlug || "", toolLabel: post.toolLabel || "",
      metaTitle: post.metaTitle || "", metaDescription: post.metaDescription || "",
      published: post.published, featured: post.featured,
      publishAt: post.publishAt ? post.publishAt.slice(0, 16) : "",
    });
    setEditorTab("write");
    setActiveLocale("es");
    void loadTranslationsSummary(post.id);
    setView("editor");
  }

  async function handleSave() {
    if (!form.title.trim()) { showToast("El título es obligatorio", false); return; }
    if (!form.content.trim()) { showToast("El contenido no puede estar vacío", false); return; }
    if (!form.categoryId) { showToast("Selecciona una categoría", false); return; }
    setSaving(true);
    try {
      const isNew = !editingId;
      const res = await fetch(isNew ? "/api/blog" : `/api/blog/${editingId}`, {
        method: isNew ? "POST" : "PUT",
        headers: hdrs(),
        body: JSON.stringify({ ...form, publishAt: form.publishAt || null }),
      });
      const data = await res.json();
      if (!res.ok) { showToast(data.error || "Error al guardar", false); return; }
      showToast(isNew ? "¡Artículo publicado!" : "Cambios guardados ✓");
      setView("list"); fetchAll();
    } finally { setSaving(false); }
  }

  async function handleDelete(id: string, title: string) {
    if (!confirm(`¿Eliminar "${title}"? Esta acción es irreversible.`)) return;
    const r = await fetch(`/api/blog/${id}`, { method: "DELETE", headers: hdrs() });
    if (r.ok) { showToast("Artículo eliminado"); fetchAll(); }
    else showToast("Error al eliminar", false);
  }

  async function toggle(post: Post, field: "published" | "featured") {
    await fetch(`/api/blog/${post.id}`, { method: "PUT", headers: hdrs(), body: JSON.stringify({ [field]: !post[field] }) });
    fetchAll();
  }

  /* ── Toolbar actions ── */
  function insertMarkdown(before: string, after = "", placeholder = "texto") {
    const ta = textareaRef.current; if (!ta) return;
    const start = ta.selectionStart; const end = ta.selectionEnd;
    const selected = form.content.slice(start, end) || placeholder;
    const newText = form.content.slice(0, start) + before + selected + after + form.content.slice(end);
    upd("content", newText);
    setTimeout(() => {
      ta.focus();
      const newPos = start + before.length + selected.length + after.length;
      ta.setSelectionRange(newPos, newPos);
    }, 0);
  }

  function insertLinePrefix(prefix: string) {
    const ta = textareaRef.current; if (!ta) return;
    const start = ta.selectionStart;
    const lineStart = form.content.lastIndexOf("\n", start - 1) + 1;
    const newText = form.content.slice(0, lineStart) + prefix + form.content.slice(lineStart);
    upd("content", newText);
    setTimeout(() => { ta.focus(); ta.setSelectionRange(start + prefix.length, start + prefix.length); }, 0);
  }

  function insertSnippet(snippet: string) {
    const ta = textareaRef.current; if (!ta) return;
    const pos = ta.selectionStart;
    const newText = form.content.slice(0, pos) + "\n" + snippet + "\n" + form.content.slice(pos);
    upd("content", newText);
    setTimeout(() => { ta.focus(); }, 0);
  }

  const charCount = form.content.length;
  const wordCount = form.content.trim() ? form.content.trim().split(/\s+/).length : 0;
  const readMin = Math.max(1, Math.round(wordCount / 200));

  const filtered = posts.filter(p => {
    const matchCat = filterCat === "all" || p.category?.slug === filterCat;
    const matchSearch = !searchQ || p.title.toLowerCase().includes(searchQ.toLowerCase());
    return matchCat && matchSearch;
  });

  /* ────────────────────────────────────────────────────────────── */
  /* LOGIN                                                          */
  /* ────────────────────────────────────────────────────────────── */
  if (!authenticated) return (
    <main className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-br from-surface-50 to-surface-100 dark:from-surface-950 dark:to-surface-900">
      <div className="card w-full max-w-sm p-8 shadow-xl">
        <div className="text-center mb-7">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-brand-500/30">
            <Lock size={24} className="text-white" />
          </div>
          <h1 className="font-display text-2xl font-black text-surface-900 dark:text-white">Panel de Blog</h1>
          <p className="text-sm text-surface-400 mt-1">Acceso solo para administradores</p>
        </div>
        <form onSubmit={handleAuth} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-surface-600 dark:text-surface-400 mb-1.5">Contraseña</label>
            <input
              type="password" value={secret} onChange={e => setSecret(e.target.value)}
              autoFocus placeholder="••••••••••••"
              className={`input-base text-base ${authError ? "border-red-400 dark:border-red-500 ring-2 ring-red-400/30" : ""}`}
            />
            {authError && (
              <p className="text-xs text-red-500 mt-1.5 flex items-center gap-1">
                <AlertCircle size={12} /> Contraseña incorrecta
              </p>
            )}
          </div>
          <button type="submit" className="btn-primary w-full justify-center py-3 text-base">
            Entrar al panel
          </button>
        </form>
        <p className="text-center text-xs text-surface-400 mt-5">
          Contraseña definida en <code className="bg-surface-100 dark:bg-surface-800 px-1.5 py-0.5 rounded">ADMIN_SECRET</code>
        </p>
      </div>
    </main>
  );

  /* ────────────────────────────────────────────────────────────── */
  /* EDITOR                                                         */
  /* ────────────────────────────────────────────────────────────── */
  if (view === "editor") return (
    <main className="min-h-screen bg-surface-50 dark:bg-surface-950">

      {/* Top bar */}
      <div className="sticky top-0 z-40 glass px-4 py-3">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button onClick={() => setView("list")} className="btn-ghost text-sm py-1.5">
              <ChevronLeft size={16} /> Lista
            </button>
            <div className="h-5 w-px bg-surface-200 dark:bg-surface-700" />
            <span className="text-sm font-semibold text-surface-900 dark:text-white truncate max-w-[200px] sm:max-w-sm">
              {form.title || "Sin título"}
            </span>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Status toggles */}
            <button
              onClick={() => upd("published", !form.published)}
              className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                form.published
                  ? "bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300"
                  : "bg-surface-100 dark:bg-surface-800 text-surface-500 dark:text-surface-400 hover:bg-surface-200 dark:hover:bg-surface-700"
              }`}
            >
              {form.published ? <Globe size={13} /> : <Lock size={13} />}
              {form.published ? "Publicado" : "Borrador"}
            </button>
            <button
              onClick={() => upd("featured", !form.featured)}
              className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                form.featured
                  ? "bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300"
                  : "bg-surface-100 dark:bg-surface-800 text-surface-500 dark:text-surface-400 hover:bg-surface-200 dark:hover:bg-surface-700"
              }`}
            >
              <Star size={13} className={form.featured ? "fill-amber-500 text-amber-500" : ""} />
              Destacado
            </button>
            <button onClick={handleSave} disabled={saving} className="btn-primary py-2 text-sm">
              {saving ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />}
              {saving ? "Guardando…" : editingId ? "Guardar" : "Publicar"}
            </button>
          </div>
        </div>
      </div>

      {editingId && (
        <div className="border-b border-surface-200 dark:border-surface-800 bg-white dark:bg-surface-900">
          <div className="max-w-6xl mx-auto px-4 py-2.5 flex items-center gap-2 overflow-x-auto">
            <span className="text-xs text-surface-400 flex items-center gap-1 shrink-0"><Languages size={13} /> Idioma:</span>
            <button
              onClick={() => selectLocale("es")}
              className={`shrink-0 px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                activeLocale === "es" ? "bg-brand-600 text-white" : "bg-surface-100 dark:bg-surface-800 text-surface-500 dark:text-surface-400"
              }`}
            >
              🇪🇸 Español (original)
            </button>
            {NON_ES_LOCALES.map((l) => (
              <button
                key={l.code}
                onClick={() => selectLocale(l.code)}
                className={`shrink-0 px-3 py-1 rounded-lg text-xs font-semibold transition-all flex items-center gap-1 ${
                  activeLocale === l.code ? "bg-brand-600 text-white" : "bg-surface-100 dark:bg-surface-800 text-surface-500 dark:text-surface-400"
                }`}
              >
                {l.label}
                {translatedLocales.has(l.code) && <Check size={11} className={activeLocale === l.code ? "text-white" : "text-emerald-500"} />}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="max-w-6xl mx-auto px-4 py-6">
        {activeLocale !== "es" ? (
          <TranslationPanel
            locale={activeLocale}
            localeLabel={NON_ES_LOCALES.find((l) => l.code === activeLocale)?.label || activeLocale}
            form={translationForm}
            setForm={setTranslationForm}
            loading={translationLoading}
            saving={translationSaving}
            exists={translationExists}
            onSave={handleSaveTranslation}
            onDelete={handleDeleteTranslation}
            originalTitle={form.title}
          />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-6">

          {/* ── Main editor column ── */}
          <div className="space-y-4">

            {/* Title */}
            <div className="card p-5">
              <input
                value={form.title}
                onChange={e => upd("title", e.target.value)}
                placeholder="Escribe el título del artículo aquí…"
                className="w-full bg-transparent border-none outline-none text-2xl sm:text-3xl font-display font-black text-surface-900 dark:text-white placeholder-surface-300 dark:placeholder-surface-700"
              />
              {form.title && (
                <p className="text-xs text-surface-400 mt-2 font-mono">
                  /blog/{form.title.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9\s-]/g,"").trim().replace(/\s+/g,"-")}
                </p>
              )}
            </div>

            {/* Content editor + preview */}
            <div className="card overflow-hidden">
              {/* Editor tabs + toolbar */}
              <div className="flex items-center justify-between px-4 pt-3 pb-2 border-b border-surface-100 dark:border-surface-800">
                <div className="flex gap-1">
                  <button
                    onClick={() => setEditorTab("write")}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                      editorTab === "write" ? "bg-brand-600 text-white shadow-sm" : "text-surface-500 hover:bg-surface-100 dark:hover:bg-surface-800"
                    }`}
                  >
                    <FileText size={13} /> Escribir
                  </button>
                  <button
                    onClick={() => setEditorTab("preview")}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                      editorTab === "preview" ? "bg-brand-600 text-white shadow-sm" : "text-surface-500 hover:bg-surface-100 dark:hover:bg-surface-800"
                    }`}
                  >
                    <Eye size={13} /> Vista previa
                  </button>
                </div>
                <span className="text-xs text-surface-400 hidden sm:block">
                  {wordCount} palabras · {readMin} min lectura
                </span>
              </div>

              {/* Markdown toolbar — only when writing */}
              {editorTab === "write" && (
                <div className="flex flex-wrap items-center gap-0.5 px-3 py-2 border-b border-surface-100 dark:border-surface-800 bg-surface-50/50 dark:bg-surface-900/50">
                  <ToolbarBtn icon={<Heading2 size={15} />} label="Encabezado H2" onClick={() => insertLinePrefix("## ")} />
                  <ToolbarBtn icon={<Heading3 size={15} />} label="Encabezado H3" onClick={() => insertLinePrefix("### ")} />
                  <div className="w-px h-4 bg-surface-200 dark:bg-surface-700 mx-1" />
                  <ToolbarBtn icon={<Bold size={15} />} label="Negrita" onClick={() => insertMarkdown("**", "**", "texto en negrita")} />
                  <ToolbarBtn icon={<Italic size={15} />} label="Cursiva" onClick={() => insertMarkdown("*", "*", "texto en cursiva")} />
                  <ToolbarBtn icon={<Code size={15} />} label="Código" onClick={() => insertMarkdown("`", "`", "código")} />
                  <div className="w-px h-4 bg-surface-200 dark:bg-surface-700 mx-1" />
                  <ToolbarBtn icon={<Link2 size={15} />} label="Enlace" onClick={() => insertMarkdown("[", "](url)", "texto del enlace")} />
                  <ToolbarBtn icon={<List size={15} />} label="Lista" onClick={() => insertLinePrefix("- ")} />
                  <ToolbarBtn icon={<Quote size={15} />} label="Cita" onClick={() => insertLinePrefix("> ")} />
                  <ToolbarBtn icon={<Minus size={15} />} label="Separador" onClick={() => insertSnippet("---")} />
                  <div className="w-px h-4 bg-surface-200 dark:bg-surface-700 mx-1" />
                  <ToolbarBtn
                    icon={<SplitSquareHorizontal size={15} />}
                    label="Bloque de código"
                    onClick={() => insertSnippet("```\n\n```")}
                  />
                </div>
              )}

              {/* Write area */}
              {editorTab === "write" && (
                <textarea
                  ref={textareaRef}
                  value={form.content}
                  onChange={e => upd("content", e.target.value)}
                  placeholder={`Escribe aquí el contenido del artículo en Markdown…

## Ejemplo de encabezado

Esto es un párrafo normal con **texto en negrita** y *cursiva*.

- Elemento de lista 1
- Elemento de lista 2

[Enlace a una herramienta](/humanizador-ia)`}
                  className="w-full min-h-[520px] resize-y bg-transparent border-none outline-none p-5 text-sm text-surface-800 dark:text-surface-200 placeholder-surface-300 dark:placeholder-surface-700 font-mono leading-relaxed"
                  spellCheck
                />
              )}

              {/* Preview area */}
              {editorTab === "preview" && (
                <div className="p-5 min-h-[520px]">
                  {form.content ? (
                    <div
                      className="prose prose-slate dark:prose-invert max-w-none
                        prose-h1:text-3xl prose-h1:font-black prose-h1:font-display
                        prose-h2:text-xl prose-h2:font-bold prose-h2:font-display prose-h2:mt-8 prose-h2:mb-3
                        prose-h3:text-lg prose-h3:font-semibold prose-h3:mt-6 prose-h3:mb-2
                        prose-p:text-surface-700 dark:prose-p:text-surface-300 prose-p:leading-relaxed prose-p:my-3
                        prose-ul:my-3 prose-li:my-0.5 prose-li:text-surface-700 dark:prose-li:text-surface-300
                        prose-a:text-brand-600 dark:prose-a:text-brand-400 prose-a:no-underline hover:prose-a:underline
                        prose-strong:text-surface-900 dark:prose-strong:text-white
                        prose-code:before:content-none prose-code:after:content-none
                        prose-hr:border-surface-200 dark:prose-hr:border-surface-700
                        prose-blockquote:border-brand-400 prose-blockquote:text-surface-500"
                      dangerouslySetInnerHTML={{ __html: renderMarkdown(form.content) }}
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center h-64 text-surface-300 dark:text-surface-600">
                      <LayoutList size={32} className="mb-3" />
                      <p className="text-sm">La vista previa aparecerá aquí</p>
                    </div>
                  )}
                </div>
              )}

              {/* Footer stats */}
              <div className="px-4 py-2 border-t border-surface-100 dark:border-surface-800 bg-surface-50/50 dark:bg-surface-900/50 flex items-center justify-between">
                <span className="text-xs text-surface-400">
                  {charCount.toLocaleString()} caracteres · {wordCount} palabras
                </span>
                <span className="text-xs text-surface-400">
                  Tiempo estimado de lectura: {readMin} min
                </span>
              </div>
            </div>

            {/* Excerpt */}
            <div className="card p-5">
              <label className="block text-xs font-semibold text-surface-500 dark:text-surface-400 mb-2 uppercase tracking-wider">
                Extracto
              </label>
              <p className="text-xs text-surface-400 mb-2">Se muestra en la lista del blog. Si lo dejas vacío se genera automáticamente.</p>
              <textarea
                value={form.excerpt}
                onChange={e => upd("excerpt", e.target.value)}
                placeholder="Breve descripción del artículo (máx. 200 caracteres)…"
                className="textarea-base min-h-[70px]"
                maxLength={250}
              />
              <p className="text-xs text-right mt-1 text-surface-400">{form.excerpt.length}/250</p>
            </div>

            {/* SEO */}
            <div className="card p-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-surface-500 dark:text-surface-400 mb-1.5 uppercase tracking-wider">
                  Meta título (SEO)
                </label>
                <input value={form.metaTitle} onChange={e => upd("metaTitle", e.target.value)}
                  placeholder="Déjalo vacío para usar el título del artículo"
                  className="input-base" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-surface-500 dark:text-surface-400 mb-1.5 uppercase tracking-wider">
                  Meta descripción (SEO)
                </label>
                <textarea value={form.metaDescription} onChange={e => upd("metaDescription", e.target.value)}
                  placeholder="Descripción para Google (150-160 caracteres)…"
                  className="textarea-base min-h-[70px]" maxLength={170}
                />
                <div className="flex justify-between mt-1">
                  <span className={`text-xs ${form.metaDescription.length > 160 ? "text-red-400" : "text-surface-400"}`}>
                    {form.metaDescription.length}/160
                  </span>
                  {form.metaDescription.length >= 140 && form.metaDescription.length <= 160 && (
                    <span className="text-xs text-emerald-500 flex items-center gap-1"><Check size={10} />Longitud ideal</span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* ── Right sidebar ── */}
          <div className="space-y-4">

            {/* Publish */}
            <div className="card p-5">
              <h3 className="text-xs font-semibold text-surface-500 dark:text-surface-400 uppercase tracking-wider mb-3">Publicación</h3>
              <div className="space-y-2.5">
                <label className="flex items-center justify-between cursor-pointer group">
                  <span className="flex items-center gap-2 text-sm text-surface-700 dark:text-surface-300">
                    <Globe size={15} className={form.published ? "text-emerald-500" : "text-surface-400"} />
                    {form.published ? "Publicado" : "Borrador"}
                  </span>
                  <button
                    onClick={() => upd("published", !form.published)}
                    className={`relative w-10 h-5.5 rounded-full transition-colors ${form.published ? "bg-emerald-500" : "bg-surface-300 dark:bg-surface-600"}`}
                    style={{ width: 40, height: 22 }}
                  >
                    <span className={`absolute top-0.5 left-0.5 w-4.5 h-4.5 bg-white rounded-full shadow transition-transform ${form.published ? "translate-x-[18px]" : ""}`}
                      style={{ width: 18, height: 18 }} />
                  </button>
                </label>
                <label className="flex items-center justify-between cursor-pointer group">
                  <span className="flex items-center gap-2 text-sm text-surface-700 dark:text-surface-300">
                    <Star size={15} className={form.featured ? "text-amber-500 fill-amber-500" : "text-surface-400"} />
                    Destacado
                  </span>
                  <button
                    onClick={() => upd("featured", !form.featured)}
                    className={`relative rounded-full transition-colors ${form.featured ? "bg-amber-500" : "bg-surface-300 dark:bg-surface-600"}`}
                    style={{ width: 40, height: 22 }}
                  >
                    <span className={`absolute top-0.5 left-0.5 bg-white rounded-full shadow transition-transform ${form.featured ? "translate-x-[18px]" : ""}`}
                      style={{ width: 18, height: 18 }} />
                  </button>
                </label>
              </div>
            </div>

            {/* Category */}
            <div className="card p-5">
              <h3 className="text-xs font-semibold text-surface-500 dark:text-surface-400 uppercase tracking-wider mb-3">Categoría *</h3>
              <div className="grid grid-cols-2 gap-2">
                {categories.map(cat => (
                  <button key={cat.id} onClick={() => upd("categoryId", cat.id)}
                    className={`p-2.5 rounded-xl text-xs font-semibold border-2 transition-all text-left ${
                      form.categoryId === cat.id
                        ? "border-brand-500 bg-brand-50 dark:bg-brand-950/40 text-brand-700 dark:text-brand-300"
                        : "border-surface-200 dark:border-surface-700 text-surface-600 dark:text-surface-400 hover:border-surface-300 dark:hover:border-surface-600"
                    }`}
                  >
                    <div className="text-lg mb-1">{cat.icon}</div>
                    {cat.label}
                  </button>
                ))}
              </div>
              {categories.length === 0 && (
                <p className="text-xs text-amber-600 dark:text-amber-400 mt-2">
                  Ve a <strong>/admin/categorias</strong> para crear categorías primero.
                </p>
              )}
            </div>

            {/* Related tool */}
            <div className="card p-5">
              <h3 className="text-xs font-semibold text-surface-500 dark:text-surface-400 uppercase tracking-wider mb-3">
                Herramienta vinculada
              </h3>
              <p className="text-xs text-surface-400 mb-3">Aparecerá un botón de llamada a la acción dentro del artículo.</p>
              <div className="space-y-2">
                <input value={form.toolSlug} onChange={e => upd("toolSlug", e.target.value)}
                  placeholder="Ej: /humanizador-ia" className="input-base text-sm" />
                <input value={form.toolLabel} onChange={e => upd("toolLabel", e.target.value)}
                  placeholder="Nombre: Humanizador IA" className="input-base text-sm" />
              </div>
            </div>

            {/* Scheduled publish */}
            <div className="card p-5">
              <h3 className="text-xs font-semibold text-surface-500 dark:text-surface-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <Clock size={12} /> Programar publicación
              </h3>
              <input type="datetime-local" value={form.publishAt} onChange={e => upd("publishAt", e.target.value)} className="input-base text-sm" />
              <p className="text-xs text-surface-400 mt-2">Déjalo vacío para publicar ahora.</p>
            </div>

            {/* Save button */}
            <button onClick={handleSave} disabled={saving} className="btn-primary w-full justify-center py-3 text-base">
              {saving ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
              {saving ? "Guardando…" : editingId ? "Guardar cambios" : "Publicar artículo"}
            </button>
          </div>
        </div>
        )}
      </div>

      {toast && (
        <div className={`fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl shadow-xl text-sm font-semibold text-white animate-slide-up ${toast.ok ? "bg-emerald-600" : "bg-red-500"}`}>
          {toast.ok ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
          {toast.msg}
        </div>
      )}
    </main>
  );

  /* ────────────────────────────────────────────────────────────── */
  /* LIST VIEW                                                      */
  /* ────────────────────────────────────────────────────────────── */
  return (
    <main className="min-h-screen bg-surface-50 dark:bg-surface-950 py-8 px-4">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
          <div>
            <h1 className="font-display text-3xl font-black text-surface-900 dark:text-white">Blog</h1>
            <p className="text-sm text-surface-400 mt-0.5">
              {posts.length} artículos · {posts.filter(p => p.published).length} publicados · {posts.filter(p => !p.published).length} borradores
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => { localStorage.removeItem("adminSecret"); setAuthenticated(false); }} className="btn-ghost text-xs">
              Cerrar sesión
            </button>
            <a href="/admin/categorias" className="btn-secondary text-sm py-2">
              Categorías
            </a>
            <button onClick={openNew} disabled={categories.length === 0} className="btn-primary">
              <Plus size={16} /> Nuevo artículo
            </button>
          </div>
        </div>

        {/* Category tabs + search */}
        <div className="flex flex-col sm:flex-row gap-3 mb-5">
          <div className="flex flex-wrap gap-2 flex-1">
            {["all", ...categories.map(c => c.slug)].map(id => {
              const cat = categories.find(c => c.slug === id);
              const count = id === "all" ? posts.length : posts.filter(p => p.category?.slug === id).length;
              return (
                <button key={id} onClick={() => setFilterCat(id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                    filterCat === id ? "bg-brand-600 text-white shadow-sm" : "bg-white dark:bg-surface-800 text-surface-500 dark:text-surface-400 border border-surface-200 dark:border-surface-700 hover:border-surface-300"
                  }`}
                >
                  {cat ? `${cat.icon} ${cat.label}` : "Todos"} ({count})
                </button>
              );
            })}
          </div>
          <input value={searchQ} onChange={e => setSearchQ(e.target.value)}
            placeholder="Buscar artículo…" className="input-base text-sm sm:w-52 py-1.5" />
        </div>

        {categories.length === 0 && !loading && (
          <div className="card p-4 mb-5 border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/20 text-sm text-amber-700 dark:text-amber-400">
            Aún no tienes categorías. Ve a <a href="/admin/categorias" className="font-bold underline">/admin/categorias</a> para crear la primera.
          </div>
        )}

        {/* Posts table */}
        {loading ? (
          <div className="card p-8 flex justify-center"><Loader2 size={24} className="animate-spin text-brand-500" /></div>
        ) : filtered.length === 0 ? (
          <div className="card p-12 text-center">
            <FileText size={40} className="text-surface-300 dark:text-surface-600 mx-auto mb-3" />
            <p className="text-surface-500 mb-4">{searchQ ? "No se encontraron artículos" : "No hay artículos todavía"}</p>
            {!searchQ && categories.length > 0 && (
              <button onClick={openNew} className="btn-primary mx-auto"><Plus size={14} /> Crear el primero</button>
            )}
          </div>
        ) : (
          <div className="card overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-surface-100 dark:border-surface-800 bg-surface-50 dark:bg-surface-900/50">
                  <th className="text-left px-5 py-3 font-semibold text-xs uppercase tracking-wider text-surface-500">Artículo</th>
                  <th className="text-left px-4 py-3 font-semibold text-xs uppercase tracking-wider text-surface-500 hidden md:table-cell">Categoría</th>
                  <th className="text-left px-4 py-3 font-semibold text-xs uppercase tracking-wider text-surface-500 hidden sm:table-cell">Fecha</th>
                  <th className="text-center px-4 py-3 font-semibold text-xs uppercase tracking-wider text-surface-500">Estado</th>
                  <th className="px-4 py-3" />
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-100 dark:divide-surface-800/50">
                {filtered.map(post => (
                  <tr key={post.id} className="hover:bg-surface-50 dark:hover:bg-surface-900/30 transition-colors">
                    <td className="px-5 py-3.5">
                      <div className="font-semibold text-surface-900 dark:text-white leading-snug max-w-xs truncate">
                        {post.title}
                      </div>
                      <div className="text-xs text-surface-400 mt-0.5 flex items-center gap-2">
                        <span>{post.readTime} lectura</span>
                        <span>·</span>
                        <span className="font-mono truncate max-w-[140px]">/blog/{post.slug}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 hidden md:table-cell">
                      {post.category && (
                        <span className={`badge text-xs ${catColor(post.category.slug)}`}>
                          {post.category.icon} {post.category.label}
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3.5 text-xs text-surface-400 hidden sm:table-cell whitespace-nowrap">
                      {new Date(post.createdAt).toLocaleDateString("es-ES", { day: "numeric", month: "short", year: "numeric" })}
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center justify-center gap-1.5">
                        <button onClick={() => toggle(post, "published")} title={post.published ? "Despublicar" : "Publicar"}
                          className={`p-1.5 rounded-lg transition-colors ${post.published ? "text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40" : "text-surface-400 hover:bg-surface-100 dark:hover:bg-surface-800"}`}>
                          {post.published ? <Globe size={14} /> : <EyeOff size={14} />}
                        </button>
                        <button onClick={() => toggle(post, "featured")} title={post.featured ? "Quitar destacado" : "Destacar"}
                          className={`p-1.5 rounded-lg transition-colors ${post.featured ? "text-amber-500 bg-amber-50 dark:bg-amber-950/40" : "text-surface-400 hover:bg-surface-100 dark:hover:bg-surface-800"}`}>
                          {post.featured ? <Star size={14} className="fill-amber-500" /> : <StarOff size={14} />}
                        </button>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center justify-end gap-1">
                        <a href={`/blog/${post.slug}`} target="_blank" rel="noopener"
                          className="p-1.5 rounded-lg text-surface-400 hover:text-surface-700 hover:bg-surface-100 dark:hover:bg-surface-800 transition-colors" title="Ver en el blog">
                          <Eye size={14} />
                        </a>
                        <button onClick={() => openEdit(post)}
                          className="p-1.5 rounded-lg text-surface-400 hover:text-brand-600 hover:bg-brand-50 dark:hover:bg-brand-950/40 transition-colors" title="Editar">
                          <Pencil size={14} />
                        </button>
                        <button onClick={() => handleDelete(post.id, post.title)}
                          className="p-1.5 rounded-lg text-surface-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors" title="Eliminar">
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {toast && (
        <div className={`fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl shadow-xl text-sm font-semibold text-white ${toast.ok ? "bg-emerald-600" : "bg-red-500"}`}>
          {toast.ok ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
          {toast.msg}
        </div>
      )}
    </main>
  );
}
