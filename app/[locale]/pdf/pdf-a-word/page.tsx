import type { Metadata } from "next";
import ToolLayout from "@/components/tools/ToolLayout";
import FilePdfProcessor from "@/components/tools/FilePdfProcessor";
import { AppLocale, isValidLocale, DEFAULT_LOCALE } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: AppLocale = isValidLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;
  const dict = await getDictionary(locale);
  const p = dict.toolPages["pdf-a-word"];
  return { title: p.metaTitle, description: p.metaDescription };
}

export default async function PdfAWordPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale: AppLocale = isValidLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;
  const dict = await getDictionary(locale);
  const p = dict.toolPages["pdf-a-word"];

  return (
    <ToolLayout toolId="pdf-a-word" locale={locale} dict={dict}>
      <FilePdfProcessor
        toolId="pdf-a-word"
        title={p.heroTitle}
        description={p.heroDescription}
        icon="📝"
        accept=".pdf"
        acceptLabel={p.acceptLabel}
        buttonLabel={p.buttonLabel}
        apiEndpoint="/api/pdf/convertir?to=word"
        outputFilename="documento.docx"
        outputMime="application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        locale={locale}
        dict={dict}
        
      />
    </ToolLayout>
  );
}
