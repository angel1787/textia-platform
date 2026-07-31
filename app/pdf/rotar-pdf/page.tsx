import type { Metadata } from "next";
import ToolLayout from "@/components/tools/ToolLayout";
import FilePdfProcessor from "@/components/tools/FilePdfProcessor";
import ToolContent from "@/components/tools/ToolContent";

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

      <ToolContent
        heading="Rotar páginas de un PDF online"
        intro="Corrige la orientación de un PDF girando sus páginas 90°, 180° o 270°. Muy común en documentos escaneados que quedaron guardados en horizontal cuando deberían verse en vertical, o al revés."
        howItWorks={[
          "Sube el PDF cuyas páginas quieres rotar (hasta 30 MB).",
          "Elige el ángulo de rotación: 90°, 180° o 270°.",
          "Descarga el PDF con la orientación corregida.",
        ]}
        useCases={[
          { title: "Corregir escaneos mal orientados", description: "Arregla documentos escaneados que quedaron girados por error del escáner o del móvil." },
          { title: "Unificar orientación en un documento", description: "Asegúrate de que todas las páginas de un PDF mixto se lean en la misma dirección." },
          { title: "Preparar documentos para imprimir", description: "Ajusta la orientación antes de enviar un documento a imprenta." },
          { title: "Corregir fotos de documentos", description: "Gira páginas generadas a partir de fotos tomadas en la orientación incorrecta." },
        ]}
        faqs={[
          { question: "¿Puedo rotar solo algunas páginas?", answer: "La rotación se aplica al documento según la configuración elegida; para necesidades más específicas de páginas individuales, contacta con soporte." },
          { question: "¿Se pierde calidad al rotar el PDF?", answer: "No, la rotación no afecta a la calidad del contenido del documento." },
          { question: "¿Qué ángulos de rotación admite?", answer: "90°, 180° y 270°, en el sentido de las agujas del reloj." },
          { question: "¿Es gratis rotar un PDF?", answer: "Sí, con un límite de 5 usos diarios en el plan gratuito." },
        ]}
      />
    </ToolLayout>
  );
}
