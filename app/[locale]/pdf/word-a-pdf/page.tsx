import type { Metadata } from "next";
import ToolLayout from "@/components/tools/ToolLayout";
import FilePdfProcessor from "@/components/tools/FilePdfProcessor";

export const metadata: Metadata = {
  title: "Word a PDF Gratis — Convierte Word a PDF Online",
  description: "Convierte documentos Word (.docx) a PDF en segundos. Gratis, sin registro y manteniendo el formato.",
};

export default function WordAPdfPage() {
  return (
    <ToolLayout toolId="word-a-pdf">
      <FilePdfProcessor
        toolId="word-a-pdf"
        title="Word a PDF"
        description="Convierte documentos Word (.docx) a PDF manteniendo el formato"
        icon="📄"
        accept=".docx,.doc"
        acceptLabel=".docx, .doc · máx. 20 MB"
        buttonLabel="Convertir a PDF"
        apiEndpoint="/api/pdf/word-a-pdf"
        outputFilename="documento.pdf"
        outputMime="application/pdf"
      />
    </ToolLayout>
  );
}
