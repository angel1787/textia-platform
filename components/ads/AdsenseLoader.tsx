"use client";

import { useEffect, useState } from "react";
import Script from "next/script";

/**
 * Los usuarios Pro no deben ver anuncios. Como AdSense usa "Auto ads"
 * (no hay bloques manuales que ocultar), la forma correcta de quitarlos
 * es no cargar el script de AdSense en absoluto para esos usuarios.
 *
 * Se comprueba el estado Pro en el cliente (igual que ya hace
 * TextProcessor) para no forzar renderizado dinámico en todo el sitio
 * — el layout raíz sigue siendo estático/SSG.
 */
export default function AdsenseLoader() {
  const [shouldLoadAds, setShouldLoadAds] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => {
        if (!cancelled && !d.isPro) setShouldLoadAds(true);
      })
      .catch(() => {
        // Si no se puede verificar, mostramos anuncios por defecto (comportamiento anterior).
        if (!cancelled) setShouldLoadAds(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (!shouldLoadAds) return null;

  return (
    <Script
      async
      src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4188117780979840"
      crossOrigin="anonymous"
      strategy="afterInteractive"
    />
  );
}
