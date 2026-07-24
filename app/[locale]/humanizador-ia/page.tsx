import type { Metadata } from "next";
import ToolLayout from "@/components/tools/ToolLayout";
import TextProcessor from "@/components/tools/TextProcessor";
import { AppLocale, isValidLocale, DEFAULT_LOCALE } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { MIN_WORDS, MAX_WORDS } from "@/lib/validation";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: AppLocale = isValidLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;
  const dict = await getDictionary(locale);
  const p = dict.toolPages.humanizador;
  return { title: p.metaTitle, description: p.metaDescription };
}

export default async function HumanizadorPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale: AppLocale = isValidLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;
  const dict = await getDictionary(locale);
  const p = dict.toolPages.humanizador;

  return (
    <ToolLayout toolId="humanizador" locale={locale} dict={dict}>
      <TextProcessor
        toolId="humanizador"
        title={p.heroTitle}
        description={p.heroDescription}
        icon="✨"
        placeholder={p.placeholder}
        buttonLabel={p.buttonLabel}
        apiEndpoint="/api/humanizar"
        maxChars={9000}
        locale={locale}
        dict={dict}
        optionDefs={[
          {
            key: "tone",
            label: p.toneLabel,
            options: [
              { value: "natural", label: p.toneOptions.natural },
              { value: "profesional", label: p.toneOptions.profesional },
              { value: "academico", label: p.toneOptions.academico },
              { value: "casual", label: p.toneOptions.casual },
            ],
          },
        ]}
      />

      {/* SEO content */}
      <article className="mt-10 prose prose-sm prose-slate dark:prose-invert max-w-none">
        <h2>{p.seoTitle1}</h2>
        <p>{p.seoP1}</p>
        <h3>{p.seoTitle2}</h3>
        <p>{p.seoP2}</p>
        <h3>{p.seoTitle3}</h3>
        <p>{p.seoP3Template.replace("{min}", String(MIN_WORDS)).replace("{max}", String(MAX_WORDS))}</p>
      </article>
    </ToolLayout>
  );
}
