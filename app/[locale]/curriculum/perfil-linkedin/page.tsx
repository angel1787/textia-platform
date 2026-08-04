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
  const p = dict.toolPages["perfil-linkedin"];
  return { title: p.metaTitle, description: p.metaDescription };
}

export default async function PerfilLinkedInPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale: AppLocale = isValidLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;
  const dict = await getDictionary(locale);
  const p = dict.toolPages["perfil-linkedin"];

  return (
    <ToolLayout toolId="perfil-linkedin" locale={locale} dict={dict}>
      <TextProcessor
        toolId="perfil-linkedin"
        title={p.heroTitle}
        description={p.heroDescription}
        icon="💼"
        placeholder={p.placeholder}
        buttonLabel={p.buttonLabel}
        apiEndpoint="/api/cv/generar"
        maxChars={9000}
        outputLabel={p.outputLabel}
        locale={locale}
        dict={dict}
        optionDefs={[
          {
            key: "tipo",
            label: p.focusLabel,
            options: [
              { value: "linkedin-general", label: p.focusOptions.general },
              { value: "linkedin-tech", label: p.focusOptions.tech },
              { value: "linkedin-marketing", label: p.focusOptions.marketing },
              { value: "linkedin-ventas", label: p.focusOptions.ventas },
              { value: "linkedin-directivo", label: p.focusOptions.directivo },
            ],
          },
        ]}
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
