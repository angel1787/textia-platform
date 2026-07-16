import type { Metadata } from "next";
import ToolLayout from "@/components/tools/ToolLayout";
import FilePdfProcessor from "@/components/tools/FilePdfProcessor";

export const metadata: Metadata = {
  title: "Comprimir PDF Gratis — Reduce el Tamaño de tu PDF",
  description: "Comprime PDFs online sin perder calidad. Reduce el tamaño de tus archivos PDF de forma gratuita.",
};

export default function ComprimirPdfPage() {
  return (
    <ToolLayout toolId="comprimir-pdf">
      <FilePdfProcessor
        toolId="comprimir-pdf"
        title="Comprimir PDF"
        description="Reduce el tamaño de tu PDF sin perder calidad"
        icon="🗜️"
        accept=".pdf"
        acceptLabel="PDF · máx. 50 MB"
        buttonLabel="Comprimir PDF"
        apiEndpoint="/api/pdf/comprimir"
        outputFilename="comprimido.pdf"
        outputMime="application/pdf"
      />
    </ToolLayout>
  );
}
