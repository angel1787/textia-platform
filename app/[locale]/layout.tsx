import { notFound } from "next/navigation";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { LOCALES, isValidLocale, AppLocale, LOCALE_BCP47 } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import HtmlLangSetter from "@/components/layout/HtmlLangSetter";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const dict = await getDictionary(locale as AppLocale);

  return (
    <>
      {/* app/layout.tsx (raíz) ya define <html lang="es">; como ese layout está
          por encima de este segmento dinámico no puede leer el parámetro de
          idioma, así que corregimos el atributo lang en el cliente aquí. */}
      <HtmlLangSetter lang={LOCALE_BCP47[locale as AppLocale]} />
      <Header locale={locale as AppLocale} dict={dict} />
      <main className="flex-1">{children}</main>
      <Footer locale={locale as AppLocale} dict={dict} />
    </>
  );
}
