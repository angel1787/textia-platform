"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import { TOOLS, CATEGORIES, SITE } from "@/lib/config";
import { localizeTools, localizeCategories } from "@/lib/i18n/toolsCategories";
import { AppLocale, DEFAULT_LOCALE, localizedPath } from "@/lib/i18n/config";
import {
  Zap, Moon, Sun, Menu, X, ChevronDown, Crown,
  Sparkles, FileText, Briefcase, Scale, User
} from "lucide-react";
import LanguageSwitcher from "./LanguageSwitcher";

const categoryIcons = {
  escritura: Sparkles,
  pdf: FileText,
  empleo: Briefcase,
  documentos: Scale,
};

interface HeaderProps {
  locale?: AppLocale;
  dict?: {
    nav?: {
      tools?: string; pricing?: string; blog?: string; aboutUs?: string; account?: string; upgradeToPro?: string; fromPrice?: string;
    };
  };
}

export default function Header({ locale = DEFAULT_LOCALE, dict }: HeaderProps) {
  const pathname = usePathname();
  const [dark, setDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [isPro, setIsPro] = useState(false);
  const megaRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<NodeJS.Timeout | undefined>(undefined);

  // Rutas internas: siempre con el prefijo de idioma (/es/precios, /en/precios...)
  const L = (path: string) => localizedPath(locale, path);

  const navLabels = {
    tools: dict?.nav?.tools ?? "Herramientas",
    pricing: dict?.nav?.pricing ?? "Precios",
    blog: dict?.nav?.blog ?? "Blog",
    aboutUs: dict?.nav?.aboutUs ?? "Nosotros",
    account: dict?.nav?.account ?? "Mi cuenta",
    upgradeToPro: dict?.nav?.upgradeToPro ?? "Hazte Pro",
    fromPrice: dict?.nav?.fromPrice ?? "desde 5,99€/mes",
  };

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
    // Check Pro from cookie-based session (not localStorage)
    fetch("/api/auth/me")
      .then(r => r.json())
      .then(d => { if (d.isPro) setIsPro(true); })
      .catch(() => {});
  }, []);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (megaRef.current && !megaRef.current.contains(e.target as Node)) {
        setMegaOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  function toggleDark() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  }

  function handleMegaEnter() {
    clearTimeout(timerRef.current);
    setMegaOpen(true);
  }

  function handleMegaLeave() {
    timerRef.current = setTimeout(() => setMegaOpen(false), 150);
  }

  const toolsByCategory = localizeCategories(CATEGORIES, locale).map((cat) => ({
    ...cat,
    tools: localizeTools(TOOLS.filter((t) => t.category === cat.id && t.available), locale),
  }));

  return (
    <header className="sticky top-0 z-50 glass border-b border-surface-200 dark:border-surface-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link href={L("/")} className="flex items-center gap-2.5 group flex-shrink-0">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
              <Zap size={16} className="text-white" />
            </div>
            <span className="font-display font-black text-xl text-surface-900 dark:text-white">
              Text<span className="text-brand-600">IA</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">

            {/* Herramientas mega menu */}
            <div
              ref={megaRef}
              className="relative"
              onMouseEnter={handleMegaEnter}
              onMouseLeave={handleMegaLeave}
            >
              <button
                className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                  megaOpen
                    ? "bg-brand-50 text-brand-700 dark:bg-brand-950/40 dark:text-brand-300"
                    : "text-surface-600 hover:text-surface-900 hover:bg-surface-100 dark:text-surface-400 dark:hover:text-surface-100 dark:hover:bg-surface-800"
                }`}
                onClick={() => setMegaOpen((p) => !p)}
              >
                {navLabels.tools}
                <ChevronDown size={14} className={`transition-transform ${megaOpen ? "rotate-180" : ""}`} />
              </button>

              {/* Mega menu */}
              {megaOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[720px] card shadow-xl p-6 grid grid-cols-2 gap-6 animate-scale-in">
                  {toolsByCategory.map((cat) => {
                    const Icon = categoryIcons[cat.id];
                    return (
                      <div key={cat.id}>
                        <Link
                          href={L(`/herramientas/${cat.id}`)}
                          className="flex items-center gap-2 mb-3 group"
                          onClick={() => setMegaOpen(false)}
                        >
                          <div className={`w-7 h-7 rounded-lg bg-gradient-to-br ${cat.gradient} flex items-center justify-center`}>
                            <Icon size={13} className="text-white" />
                          </div>
                          <span className="font-semibold text-sm text-surface-900 dark:text-surface-100 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                            {cat.label}
                          </span>
                        </Link>
                        <ul className="space-y-0.5">
                          {cat.tools.map((tool) => (
                            <li key={tool.id}>
                              <Link
                                href={L(tool.slug)}
                                className="flex items-center gap-2 px-2 py-1.5 rounded-lg text-xs text-surface-600 dark:text-surface-400 hover:bg-surface-100 dark:hover:bg-surface-800 hover:text-surface-900 dark:hover:text-surface-100 transition-colors"
                                onClick={() => setMegaOpen(false)}
                              >
                                <span>{tool.icon}</span>
                                {tool.label}
                                {tool.badge && (
                                  <span className={`ml-auto badge-${tool.badge}`}>
                                    {tool.badge === "nuevo" ? "Nuevo" : tool.badge === "popular" ? "Popular" : "Pro"}
                                  </span>
                                )}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {[
              { href: L("/precios"), label: navLabels.pricing },
              { href: L("/blog"), label: navLabels.blog },
              { href: L("/sobre-nosotros"), label: navLabels.aboutUs },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                  pathname === item.href
                    ? "bg-brand-50 text-brand-700 dark:bg-brand-950/40 dark:text-brand-300"
                    : "text-surface-600 hover:text-surface-900 hover:bg-surface-100 dark:text-surface-400 dark:hover:text-surface-100 dark:hover:bg-surface-800"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {/* Pro badge / Mi cuenta */}
            {isPro && (
              <Link
                href={L("/cuenta")}
                className="hidden md:flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-100 dark:bg-amber-950/50 text-amber-700 dark:text-amber-400 text-xs font-semibold hover:bg-amber-200 dark:hover:bg-amber-900/60 transition-colors"
              >
                <Crown size={12} />
                Pro
              </Link>
            )}

            {/* Upgrade CTA */}
            {!isPro && (
              <Link href={L("/precios")} className="hidden md:flex btn-primary text-xs px-3 py-1.5">
                <Crown size={13} />
                {navLabels.upgradeToPro}
              </Link>
            )}

            {/* Selector de idioma */}
            <LanguageSwitcher currentLocale={locale} />

            {/* Mi cuenta */}
            <Link
              href={L("/cuenta")}
              className="btn-ghost p-2"
              aria-label={navLabels.account}
              title={navLabels.account}
            >
              <User size={18} />
            </Link>

            {/* Dark mode toggle */}
            <button
              onClick={toggleDark}
              className="btn-ghost p-2"
              aria-label={dark ? "Modo claro" : "Modo oscuro"}
            >
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* Mobile menu */}
            <button
              onClick={() => setMenuOpen((p) => !p)}
              className="md:hidden btn-ghost p-2"
              aria-label="Menú"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-surface-200 dark:border-surface-800 bg-white dark:bg-surface-950 max-h-[80vh] overflow-y-auto">
          <div className="px-4 py-4 space-y-6">
            {toolsByCategory.map((cat) => (
              <div key={cat.id}>
                <p className="text-xs font-semibold uppercase tracking-wider text-surface-400 mb-2">
                  {cat.label}
                </p>
                <ul className="space-y-1">
                  {cat.tools.map((tool) => (
                    <li key={tool.id}>
                      <Link
                        href={L(tool.slug)}
                        className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm text-surface-700 dark:text-surface-300 hover:bg-surface-100 dark:hover:bg-surface-800 transition-colors"
                        onClick={() => setMenuOpen(false)}
                      >
                        <span>{tool.icon}</span>
                        {tool.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="border-t border-surface-200 dark:border-surface-800 pt-4 space-y-1">
              {[
                { href: L("/precios"), label: navLabels.pricing },
                { href: L("/blog"), label: navLabels.blog },
                { href: L("/sobre-nosotros"), label: navLabels.aboutUs },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block px-3 py-2 rounded-xl text-sm text-surface-700 dark:text-surface-300 hover:bg-surface-100 dark:hover:bg-surface-800 transition-colors"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href={L("/cuenta")}
                className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm text-surface-700 dark:text-surface-300 hover:bg-surface-100 dark:hover:bg-surface-800 transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                <User size={15} /> {navLabels.account}
              </Link>
            </div>
            <Link
              href={L("/precios")}
              className="btn-primary w-full justify-center"
              onClick={() => setMenuOpen(false)}
            >
              <Crown size={15} />
              {navLabels.upgradeToPro} — {navLabels.fromPrice}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
