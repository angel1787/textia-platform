"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import {
  Copy, Check, TrendingUp, Users, MousePointerClick, Wallet, Clock,
  Send, ExternalLink, Loader2, Download,
} from "lucide-react";

type Summary = {
  clicks: number; signups: number; conversions: number; activeCustomers: number;
  conversionRate: number; commissionTotal: number; commissionPaid: number; commissionPending: number;
  level: string; levelLabel: string; nextLevel: string | null; nextLevelLabel: string | null;
  customersToNextLevel: number | null;
};

type Resource = { id: string; title: string; type: string; url: string; thumbnailUrl: string | null };
type Activity = { id: string; type: string; message: string; createdAt: string };

export default function PartnerDashboardPage() {
  const [code, setCode] = useState("");
  const [email, setEmail] = useState("");
  const [logged, setLogged] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [partner, setPartner] = useState<{ name: string; email: string; referralCode: string; qrCodeUrl: string | null; telegramJoined: boolean } | null>(null);
  const [summary, setSummary] = useState<Summary | null>(null);
  const [resources, setResources] = useState<Resource[]>([]);
  const [activity, setActivity] = useState<Activity[]>([]);
  const [copied, setCopied] = useState(false);

  // Persistimos credenciales ligeras en localStorage solo para no repetir el login;
  // no sustituyen a la autenticación del servidor en cada petición.
  useEffect(() => {
    const saved = localStorage.getItem("textia_partner_creds");
    if (saved) {
      const { code, email } = JSON.parse(saved);
      setCode(code);
      setEmail(email);
      void handleLogin(code, email);
    }
  }, []);

  const [minPayoutAmount, setMinPayoutAmount] = useState<number>(10);

  async function handleLogin(c: string, e: string) {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/partners/me?code=${encodeURIComponent(c)}&email=${encodeURIComponent(e)}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "No se pudo acceder al panel");
      setPartner(data.partner);
      setSummary(data.summary);
      setResources(data.resources);
      setActivity(data.recentActivity);
      setMinPayoutAmount(data.minPayoutAmount ?? 10);
      setLogged(true);
      localStorage.setItem("textia_partner_creds", JSON.stringify({ code: c, email: e }));
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  const referralLink = partner ? `${typeof window !== "undefined" ? window.location.origin : ""}/api/partners/track/click?ref=${partner.referralCode}` : "";

  function copyLink() {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  if (!logged) {
    return (
      <main className="py-24 px-4">
        <div className="max-w-sm mx-auto card p-8">
          <h1 className="font-display text-2xl font-bold text-surface-900 dark:text-white mb-1">Panel de partner</h1>
          <p className="text-sm text-surface-500 dark:text-surface-400 mb-6">
            Accede con tu código de referido y el email de tu solicitud.
          </p>
          <form
            onSubmit={(e) => { e.preventDefault(); void handleLogin(code, email); }}
            className="space-y-3"
          >
            <input
              placeholder="Código de referido"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              className="w-full rounded-xl border border-surface-200 dark:border-surface-700 bg-white dark:bg-surface-900 px-4 py-2.5 text-sm"
            />
            <input
              placeholder="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-surface-200 dark:border-surface-700 bg-white dark:bg-surface-900 px-4 py-2.5 text-sm"
            />
            {error && <p className="text-sm text-red-500">{error}</p>}
            <button
              disabled={loading}
              className="w-full px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-semibold text-sm flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {loading && <Loader2 size={16} className="animate-spin" />}
              Entrar
            </button>
          </form>
          <p className="text-xs text-surface-400 mt-4">
            ¿Aún no eres partner? <a href="/partners/apply" className="text-brand-600 dark:text-brand-400 font-medium">Solicita acceso aquí</a>
          </p>
        </div>
      </main>
    );
  }

  if (!summary || !partner) return null;

  return (
    <main className="py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
          <div>
            <h1 className="font-display text-3xl font-black text-surface-900 dark:text-white">Hola, {partner.name}</h1>
            <p className="text-surface-500 dark:text-surface-400 text-sm">
              Nivel actual: <span className="font-semibold text-brand-600 dark:text-brand-400">{summary.levelLabel}</span>
              {summary.nextLevelLabel && summary.customersToNextLevel !== null && (
                <> · Te faltan <b>{summary.customersToNextLevel}</b> clientes activos para {summary.nextLevelLabel}</>
              )}
            </p>
          </div>
          <a
            href="https://t.me/+PRXdi0JGgQ04MTVk"
            target="_blank"
            rel="noreferrer"
            className="text-sm px-4 py-2 rounded-xl border border-surface-200 dark:border-surface-700 flex items-center gap-2"
          >
            <Send size={14} /> Grupo privado de Telegram <ExternalLink size={12} />
          </a>
        </div>

        {/* Enlace + QR */}
        <div className="card p-6 mb-8 flex flex-col sm:flex-row items-center gap-6">
          {partner.qrCodeUrl && (
            <Image src={partner.qrCodeUrl} alt="QR de referido" width={120} height={120} className="rounded-lg border border-surface-200 dark:border-surface-700" unoptimized />
          )}
          <div className="flex-1 w-full">
            <div className="text-sm text-surface-500 dark:text-surface-400 mb-1.5">Tu enlace personalizado</div>
            <div className="flex items-center gap-2">
              <code className="flex-1 truncate text-sm bg-surface-50 dark:bg-surface-800 px-3 py-2 rounded-lg">{referralLink}</code>
              <button onClick={copyLink} className="px-3 py-2 rounded-lg bg-brand-600 hover:bg-brand-700 text-white flex items-center gap-1.5 text-sm shrink-0">
                {copied ? <Check size={14} /> : <Copy size={14} />} {copied ? "Copiado" : "Copiar"}
              </button>
            </div>
          </div>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Kpi icon={MousePointerClick} label="Clicks" value={summary.clicks} />
          <Kpi icon={Users} label="Clientes Premium" value={summary.activeCustomers} />
          <Kpi icon={TrendingUp} label="Conversión" value={`${summary.conversionRate}%`} />
          <Kpi icon={Wallet} label="Comisión acumulada" value={`${summary.commissionTotal.toFixed(2)}€`} />
          <Kpi icon={Check} label="Pagado" value={`${summary.commissionPaid.toFixed(2)}€`} />
          <Kpi icon={Clock} label="Pendiente de pago" value={`${summary.commissionPending.toFixed(2)}€`} />
          <Kpi icon={Users} label="Registros" value={summary.signups} />
          <Kpi icon={TrendingUp} label="Conversiones totales" value={summary.conversions} />
        </div>

        <p className="text-xs text-surface-400 -mt-4 mb-8">
          Los pagos se procesan mensualmente. Importe mínimo de pago: {minPayoutAmount}€ — si no lo alcanzas, se acumula al siguiente mes.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recursos */}
          <div className="card p-6">
            <h2 className="font-display font-bold text-surface-900 dark:text-white mb-4">Recursos disponibles</h2>
            <div className="space-y-2">
              {resources.length === 0 && <p className="text-sm text-surface-400">Aún no hay recursos publicados.</p>}
              {resources.map((r) => (
                <a key={r.id} href={r.url} target="_blank" rel="noreferrer" className="flex items-center justify-between px-4 py-2.5 rounded-xl border border-surface-200 dark:border-surface-700 text-sm hover:border-brand-400">
                  <span>{r.title} <span className="text-surface-400">· {r.type}</span></span>
                  <Download size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Actividad / noticias */}
          <div className="card p-6">
            <h2 className="font-display font-bold text-surface-900 dark:text-white mb-4">Noticias del programa</h2>
            <div className="space-y-3">
              {activity.length === 0 && <p className="text-sm text-surface-400">Sin actividad todavía.</p>}
              {activity.map((a) => (
                <div key={a.id} className="text-sm border-l-2 border-brand-500 pl-3">
                  <div className="text-surface-700 dark:text-surface-300">{a.message}</div>
                  <div className="text-xs text-surface-400">{new Date(a.createdAt).toLocaleString("es-ES")}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

function Kpi({ icon: Icon, label, value }: { icon: any; label: string; value: string | number }) {
  return (
    <div className="card p-4">
      <Icon size={16} className="text-brand-500 mb-2" />
      <div className="text-xl font-black text-surface-900 dark:text-white">{value}</div>
      <div className="text-xs text-surface-500 dark:text-surface-400">{label}</div>
    </div>
  );
}
