import type { Metadata } from "next";
import ToolLayout from "@/components/tools/ToolLayout";
import FilePdfProcessor from "@/components/tools/FilePdfProcessor";
import ToolContent from "@/components/tools/ToolContent";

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

      <ToolContent
        heading="Convertir Word a PDF online"
        intro="Convierte documentos de Word (.doc o .docx) a formato PDF conservando el diseño, las fuentes y el formato original. El PDF resultante es ideal para compartir documentos que no deben poder editarse, o para asegurarte de que se vean igual en cualquier dispositivo."
        howItWorks={[
          "Sube tu documento Word (.docx o .doc, hasta 20 MB).",
          "El sistema genera el PDF conservando el diseño original.",
          "Descarga el PDF listo para enviar o imprimir.",
        ]}
        useCases={[
          { title: "Enviar CV o cartas de presentación", description: "Convierte tu currículum de Word a PDF para que se vea igual en cualquier ordenador." },
          { title: "Entregar trabajos académicos", description: "Muchas plataformas exigen entregar documentos en PDF en lugar de Word." },
          { title: "Compartir contratos", description: "Convierte propuestas o contratos a PDF para evitar que se modifiquen accidentalmente." },
          { title: "Archivar documentos", description: "El PDF es un formato más estable a largo plazo para guardar documentos importantes." },
        ]}
        faqs={[
          { question: "¿Se conservan las imágenes y tablas del Word?", answer: "Sí, el conversor mantiene imágenes, tablas y formato de texto del documento original." },
          { question: "¿Funciona con documentos .doc antiguos?", answer: "Sí, admite tanto el formato moderno .docx como el formato clásico .doc." },
          { question: "¿Hay marca de agua en el PDF resultante?", answer: "No, el PDF generado no incluye ninguna marca de agua." },
          { question: "¿Cuántas conversiones puedo hacer gratis?", answer: "5 conversiones diarias en el plan gratuito. Los planes Pro ofrecen uso ilimitado." },
        ]}
      />
    </ToolLayout>
  );
}
