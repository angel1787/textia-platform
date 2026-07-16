import type { Metadata } from "next";
import ToolLayout from "@/components/tools/ToolLayout";
import FilePdfProcessor from "@/components/tools/FilePdfProcessor";

export const metadata: Metadata = {
  title: "Rotar PDF Gratis — Gira las Páginas de tu PDF Online",
  description: "Rota páginas de un PDF en línea de forma gratuita. 90°, 180° o 270°. Sin registro.",
};

export default function RotarPdfPage() {
  return (
    <ToolLayout toolId="rotar-pdf">
      <FilePdfProcessor
        toolId="rotar-pdf"
        title="Rotar PDF"
        description="Gira las páginas de tu PDF 90°, 180° o 270°"
        icon="🔃"
        accept=".pdf"
        acceptLabel="PDF · máx. 30 MB"
        buttonLabel="Rotar PDF"
        apiEndpoint="/api/pdf/rotar"
        outputFilename="rotado.pdf"
        outputMime="application/pdf"
      />
    </ToolLayout>
  );
}
