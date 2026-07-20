import type { Metadata } from "next";
import ToolLayout from "@/components/tools/ToolLayout";
import FilePdfProcessor from "@/components/tools/FilePdfProcessor";

export const metadata: Metadata = {
  title: "Unir PDF Gratis — Combina Varios PDF en Uno",
  description: "Une varios archivos PDF en un único documento en segundos. Gratis y sin registro.",
};

export default function UnirPdfPage() {
  return (
    <ToolLayout toolId="unir-pdf">
      <FilePdfProcessor
        toolId="unir-pdf"
        title="Unir PDF"
        description="Combina varios archivos PDF en uno solo"
        icon="🔗"
        accept=".pdf"
        acceptLabel="PDF · selecciona varios"
        buttonLabel="Unir PDFs"
        apiEndpoint="/api/pdf/unir"
        outputFilename="unido.pdf"
        outputMime="application/pdf"
        multiple={true}
      />
    </ToolLayout>
  );
}
