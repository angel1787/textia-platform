import type { Metadata } from "next";
import ToolLayout from "@/components/tools/ToolLayout";
import ToolContent from "@/components/tools/ToolContent";
import TextProcessor from "@/components/tools/TextProcessor";
import { AppLocale, isValidLocale, DEFAULT_LOCALE } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: AppLocale = isValidLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;
  const dict = await getDictionary(locale);
  const p = dict.toolPages["analizar-hipoteca"];
  return { title: p.metaTitle, description: p.metaDescription };
}

export default async function AnalizarHipotecaPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale: AppLocale = isValidLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;
  const dict = await getDictionary(locale);
  const p = dict.toolPages["analizar-hipoteca"];

  return (
    <ToolLayout toolId="analizar-hipoteca" locale={locale} dict={dict}>
      <TextProcessor
        toolId="analizar-hipoteca"
        title={p.heroTitle}
        description={p.heroDescription}
        icon="🏠"
        placeholder={p.placeholder}
        buttonLabel={p.buttonLabel}
        apiEndpoint="/api/legal/simplificar"
        extraParams={{ tipo: "hipoteca" }}
        outputLabel={p.outputLabel}
        maxChars={9000}
        locale={locale}
        dict={dict}
      />

      {p.content && (
        <ToolContent
          heading={p.content.heading}
          intro={p.content.intro}
          howItWorks={p.content.howItWorks}
          useCases={p.content.useCases}
          faqs={p.content.faqs}
        />
      )}
    </ToolLayout>
  );
}
