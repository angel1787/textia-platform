import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { SITE } from "@/lib/config";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — Suite de Herramientas IA en Español`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  keywords: ["herramientas ia", "humanizador ia", "detector ia", "parafraseador", "resumidor", "conversor pdf", "generador cv", "documentos legales ia español"],
  robots: { index: true, follow: true },
  openGraph: { type: "website", locale: "es_ES", siteName: SITE.name },
  verification: { google: "ca-pub-4188117780979840" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        {/* Tema oscuro sin flash */}
        <script dangerouslySetInnerHTML={{
          __html: `try{if(localStorage.getItem('theme')==='dark'||(!localStorage.getItem('theme')&&window.matchMedia('(prefers-color-scheme:dark)').matches)){document.documentElement.classList.add('dark')}}catch(e){}`
        }} />
        {/* Google AdSense — solo se carga, Google gestiona la colocación automática */}
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4188117780979840"
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-screen flex flex-col antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
