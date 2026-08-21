"use client";

import { useEffect, useState } from "react";

/**
 * Igual que AdsterraLoader: los usuarios Pro no ven anuncios.
 * Este es el script de Monetag (In-Page Push), zona 11622205.
 * A diferencia de Adsterra, el código de Monetag es JS inline que
 * crea su propio <script> en el DOM, así que se inyecta manualmente
 * en vez de usar next/script con un simple "src".
 */
export default function MonetagLoader() {
  const [shouldLoadAds, setShouldLoadAds] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => {
        if (!cancelled && !d.isPro) setShouldLoadAds(true);
      })
      .catch(() => {
        if (!cancelled) setShouldLoadAds(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!shouldLoadAds) return;
    if (document.querySelector('script[data-zone="11622205"]')) return; // evita duplicados

    (function (s: HTMLScriptElement) {
      s.dataset.zone = "11622205";
      s.src = "https://nap5k.com/tag.min.js";
    })(
      [document.documentElement, document.body]
        .filter(Boolean)
        .pop()!
        .appendChild(document.createElement("script")) as HTMLScriptElement
    );
  }, [shouldLoadAds]);

  return null;
}
