import type { Metadata } from "next";
import ToolLayout from "@/components/tools/ToolLayout";
import FilePdfProcessor from "@/components/tools/FilePdfProcessor";
import ToolContent from "@/components/tools/ToolContent";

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

      <ToolContent
        heading="Unir varios PDF en un solo archivo"
        intro="Combina dos o más archivos PDF en un único documento, respetando el orden en el que los subas. Útil cuando tienes varios documentos relacionados (facturas, escaneos, capítulos) y necesitas enviarlos o archivarlos como un solo archivo."
        howItWorks={[
          "Selecciona los archivos PDF que quieres combinar (puedes elegir varios a la vez).",
          "El sistema los une respetando el orden de selección.",
          "Descarga el PDF final combinado.",
        ]}
        useCases={[
          { title: "Combinar documentación para trámites", description: "Une DNI, justificantes y formularios escaneados en un solo PDF para enviar en una solicitud." },
          { title: "Unir capítulos de un documento", description: "Combina varios PDFs de un mismo informe o libro en un único archivo." },
          { title: "Preparar dossiers", description: "Junta propuestas, presupuestos y anexos en un solo documento para enviar a un cliente." },
          { title: "Archivar facturas", description: "Combina varias facturas mensuales en un único PDF para su archivo." },
        ]}
        faqs={[
          { question: "¿En qué orden se unen los archivos?", answer: "En el orden en que los selecciones o subas; puedes reorganizarlos antes de confirmar la unión." },
          { question: "¿Cuántos PDFs puedo unir a la vez?", answer: "Puedes seleccionar varios archivos en una misma operación, dentro del límite de tamaño total permitido en tu plan." },
          { question: "¿Se pierde calidad al unir los PDFs?", answer: "No, el contenido de cada PDF se conserva tal cual sin recomprimir ni perder calidad." },
          { question: "¿Es gratis unir PDFs?", answer: "Sí, con un límite de 5 usos diarios en el plan gratuito." },
        ]}
      />
    </ToolLayout>
  );
}
