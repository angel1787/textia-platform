import type { Metadata } from "next";
import ToolLayout from "@/components/tools/ToolLayout";
import FilePdfProcessor from "@/components/tools/FilePdfProcessor";

export const metadata: Metadata = {
  title: "Dividir PDF Gratis — Separa Páginas de tu PDF Online",
  description: "Divide un PDF en páginas individuales o rangos de páginas. Gratis, rápido y sin registro.",
};

export default function DividirPdfPage() {
  return (
    <ToolLayout toolId="dividir-pdf">
      <FilePdfProcessor
        toolId="dividir-pdf"
        title="Dividir PDF"
        description="Separa un PDF en páginas individuales o rangos específicos"
        icon="✂️"
        accept=".pdf"
        acceptLabel="PDF · máx. 30 MB"
        buttonLabel="Dividir PDF"
        apiEndpoint="/api/pdf/dividir"
        outputFilename="paginas.pdf"
        outputMime="application/pdf"
      />
    </ToolLayout>
  );
}
