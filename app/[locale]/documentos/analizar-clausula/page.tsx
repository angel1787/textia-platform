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
  const p = dict.toolPages["analizar-clausula"];
  return { title: p.metaTitle, description: p.metaDescription };
}

export default async function AnalizarClausulaPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale: AppLocale = isValidLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;
  const dict = await getDictionary(locale);
  const p = dict.toolPages["analizar-clausula"];

  return (
    <ToolLayout toolId="analizar-clausula" locale={locale} dict={dict}>
      <TextProcessor
        toolId="analizar-clausula"
        title={p.heroTitle}
        description={p.heroDescription}
        icon="🔎"
        placeholder={p.placeholder}
        buttonLabel={p.buttonLabel}
        apiEndpoint="/api/legal/simplificar"
        extraParams={{ tipo: "cláusula" }}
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
