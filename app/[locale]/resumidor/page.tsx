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
  const p = dict.toolPages.resumidor;
  return { title: p.metaTitle, description: p.metaDescription };
}

export default async function ResumidorPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale: AppLocale = isValidLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;
  const dict = await getDictionary(locale);
  const p = dict.toolPages.resumidor;

  return (
    <ToolLayout toolId="resumidor" locale={locale} dict={dict}>
      <TextProcessor
        toolId="resumidor"
        title={p.heroTitle}
        description={p.heroDescription}
        icon="📋"
        placeholder={p.placeholder}
        buttonLabel={p.buttonLabel}
        apiEndpoint="/api/resumir"
        maxChars={10000}
        locale={locale}
        dict={dict}
        optionDefs={[
          {
            key: "length",
            label: p.lengthLabel,
            options: [
              { value: "corto", label: p.lengthOptions.corto },
              { value: "largo", label: p.lengthOptions.largo },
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
