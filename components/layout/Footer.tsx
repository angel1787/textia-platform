import Link from "next/link";
import { SITE } from "@/lib/config";
import { AppLocale, DEFAULT_LOCALE, localizedPath } from "@/lib/i18n/config";

interface FooterProps {
  locale?: AppLocale;
  dict?: {
    footer?: {
      rights?: string; legal?: string; privacy?: string; terms?: string; cookies?: string; contact?: string; tagline?: string;
    };
  };
}

export default function Footer({ locale = DEFAULT_LOCALE, dict }: FooterProps) {
  const year = new Date().getFullYear();
  const L = (path: string) => localizedPath(locale, path);
  const t = {
    tagline: dict?.footer?.tagline ?? "Suite de herramientas IA en español. Humaniza, resume, analiza y convierte texto y documentos.",
    legal: dict?.footer?.legal ?? "Aviso Legal",
    privacy: dict?.footer?.privacy ?? "Política de Privacidad",
    terms: dict?.footer?.terms ?? "Términos y Condiciones",
    cookies: dict?.footer?.cookies ?? "Política de Cookies",
    rights: dict?.footer?.rights ?? "Todos los derechos reservados.",
  };

  return (
    <footer className="border-t border-surface-200 dark:border-surface-800 bg-surface-50 dark:bg-surface-950 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 mb-8">
          <div>
            <p className="font-display font-black text-surface-900 dark:text-white text-lg mb-3">⚡ TextIA</p>
            <p className="text-xs text-surface-400 dark:text-surface-500 leading-relaxed">{t.tagline}</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-surface-500 dark:text-surface-400 uppercase tracking-wider mb-3">Herramientas</p>
            <ul className="space-y-2 text-sm">
              {[
                ["/humanizador-ia", "Humanizador IA"],
                ["/parafraseador", "Parafraseador"],
                ["/resumidor", "Resumidor"],
                ["/detector-ia", "Detector IA"],
                ["/pdf/comprimir-pdf", "Comprimir PDF"],
              ].map(([href, label]) => (
                <li key={href}><Link href={L(href)} className="text-surface-500 dark:text-surface-400 hover:text-surface-900 dark:hover:text-white transition-colors text-sm">{label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold text-surface-500 dark:text-surface-400 uppercase tracking-wider mb-3">Empresa</p>
            <ul className="space-y-2 text-sm">
              {[
                ["/blog", "Blog"],
                ["/precios", "Precios"],
                ["/contacto", "Contacto"],
                ["/sobre-nosotros", "Sobre nosotros"],
              ].map(([href, label]) => (
                <li key={href}><Link href={L(href)} className="text-surface-500 dark:text-surface-400 hover:text-surface-900 dark:hover:text-white transition-colors text-sm">{label}</Link></li>
              ))}
              <li>
                <Link href="/partners/apply" className="inline-flex items-center gap-1 text-brand-600 dark:text-brand-400 font-medium hover:text-brand-700 dark:hover:text-brand-300 transition-colors text-sm">
                  💰 Programa de Partners
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold text-surface-500 dark:text-surface-400 uppercase tracking-wider mb-3">Legal</p>
            <ul className="space-y-2 text-sm">
              {[
                ["/privacidad", t.privacy],
                ["/terminos", t.terms],
                ["/cookies", t.cookies],
                ["/aviso-legal", t.legal],
              ].map(([href, label]) => (
                <li key={href}><Link href={L(href)} className="text-surface-500 dark:text-surface-400 hover:text-surface-900 dark:hover:text-white transition-colors text-sm">{label}</Link></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-surface-200 dark:border-surface-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-surface-400">© {year} TextIA · Ángel del Pozo · Cuenca, España — {t.rights}</p>
          <p className="text-xs text-surface-400">Hecho con ❤️ en España · <a href="mailto:supporteamtextia@gmail.com" className="hover:text-surface-600 dark:hover:text-surface-300 transition-colors">supporteamtextia@gmail.com</a></p>
        </div>
      </div>
    </footer>
  );
}