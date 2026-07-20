import type { Metadata } from "next";
import ToolLayout from "@/components/tools/ToolLayout";
import FilePdfProcessor from "@/components/tools/FilePdfProcessor";

export const metadata: Metadata = {
  title: "PDF a Word Gratis — Convierte PDF a Word Online",
  description: "Convierte archivos PDF a documentos Word editables (.docx) en segundos. Gratis, sin registro y sin perder el formato.",
};

export default function PdfAWordPage() {
  return (
    <ToolLayout toolId="pdf-a-word">
      <FilePdfProcessor
        toolId="pdf-a-word"
        title="PDF a Word"
        description="Convierte tu PDF a un documento Word editable"
        icon="📝"
        accept=".pdf"
        acceptLabel="PDF · máx. 20 MB"
        buttonLabel="Convertir a Word"
        apiEndpoint="/api/pdf/convertir?to=word"
        outputFilename="documento.docx"
        outputMime="application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      />
    </ToolLayout>
  );
}
