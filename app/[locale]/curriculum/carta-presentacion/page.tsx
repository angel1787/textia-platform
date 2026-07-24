import type { Metadata } from "next";
import CartaPresentacionClient from "./CartaPresentacionClient";
import { AppLocale, isValidLocale, DEFAULT_LOCALE } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: AppLocale = isValidLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;
  const dict = await getDictionary(locale);
  const p = dict.toolPages["carta-presentacion"];
  return { title: p.metaTitle, description: p.metaDescription };
}

export default async function CartaPresentacionPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale: AppLocale = isValidLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;
  const dict = await getDictionary(locale);

  return <CartaPresentacionClient locale={locale} dict={dict} />;
}
