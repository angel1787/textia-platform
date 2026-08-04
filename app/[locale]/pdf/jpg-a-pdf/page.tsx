import type { Metadata } from "next";
import ToolLayout from "@/components/tools/ToolLayout";
import ToolContent from "@/components/tools/ToolContent";
import FilePdfProcessor from "@/components/tools/FilePdfProcessor";
import { AppLocale, isValidLocale, DEFAULT_LOCALE } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: AppLocale = isValidLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;
  const dict = await getDictionary(locale);
  const p = dict.toolPages["jpg-a-pdf"];
  return { title: p.metaTitle, description: p.metaDescription };
}

export default async function JpgAPdfPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale: AppLocale = isValidLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;
  const dict = await getDictionary(locale);
  const p = dict.toolPages["jpg-a-pdf"];

  return (
    <ToolLayout toolId="jpg-a-pdf" locale={locale} dict={dict}>
      <FilePdfProcessor
        toolId="jpg-a-pdf"
        title={p.heroTitle}
        description={p.heroDescription}
        icon="🖼️"
        accept=".jpg,.jpeg,.png,.webp"
        acceptLabel={p.acceptLabel}
        buttonLabel={p.buttonLabel}
        apiEndpoint="/api/pdf/jpg-a-pdf"
        outputFilename="imagenes.pdf"
        outputMime="application/pdf"
        locale={locale}
        dict={dict}
        multiple={true}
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
