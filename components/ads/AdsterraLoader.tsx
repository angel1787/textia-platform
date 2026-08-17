"use client";

import { useEffect, useState } from "react";
import Script from "next/script";

/**
 * Igual que AdsenseLoader: los usuarios Pro no ven anuncios.
 * Se comprueba el estado Pro en /api/auth/me y solo se carga
 * el script de Adsterra (Social Bar) si el usuario NO es Pro.
 */
export default function AdsterraLoader() {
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

  if (!shouldLoadAds) return null;

  return (
    <Script
      async
      data-cfasync="false"
      src="https://pl30887191.effectivecpmnetwork.com/02/a3/eb/02a3ebfa4f60c7ef50b9c54b904d95d5.js"
      strategy="afterInteractive"
    />
  );
}
