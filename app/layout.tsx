import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/config";
import AdsenseLoader from "@/components/ads/AdsenseLoader";
import AdsterraLoader from "@/components/ads/AdsterraLoader";
import ProUpgradeBanner from "@/components/ui/ProUpgradeBanner";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — Suite de Herramientas IA en Español`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [
    "herramientas ia",
    "humanizador ia",
    "detector ia",
    "parafraseador",
    "resumidor",
    "conversor pdf",
    "generador cv",
    "documentos legales ia español",
  ],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "es_ES",
    siteName: SITE.name,
  },
  verification: {
    google: "ca-pub-4188117780979840",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${inter.variable} ${jakarta.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                if (
                  localStorage.getItem('theme') === 'dark' ||
                  (!localStorage.getItem('theme') &&
                    window.matchMedia('(prefers-color-scheme: dark)').matches)
                ) {
                  document.documentElement.classList.add('dark');
                }
              } catch(e) {}
            `,
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              fetch('/api/auth/me').then(function(r){ return r.json(); }).then(function(d){
                if (d && d.isPro) return; // usuarios Pro no cargan el anuncio
                (function(s){s.dataset.zone='11622205',s.src='https://nap5k.com/tag.min.js'})([document.documentElement, document.body].filter(Boolean).pop().appendChild(document.createElement('script')))
              }).catch(function(){
                (function(s){s.dataset.zone='11622205',s.src='https://nap5k.com/tag.min.js'})([document.documentElement, document.body].filter(Boolean).pop().appendChild(document.createElement('script')))
              });
            `,
          }}
        />
      </head>

      <body className="min-h-screen flex flex-col antialiased">
        {children}
        <AdsenseLoader />
        <AdsterraLoader />
        <ProUpgradeBanner />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
