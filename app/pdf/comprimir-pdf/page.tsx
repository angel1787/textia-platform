import type { Metadata } from "next";
import ToolLayout from "@/components/tools/ToolLayout";
import FilePdfProcessor from "@/components/tools/FilePdfProcessor";
import ToolContent from "@/components/tools/ToolContent";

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

      <ToolContent
        heading="Comprimir PDF sin perder calidad"
        intro="Reduce el peso de tus archivos PDF optimizando las imágenes y la estructura interna del documento, manteniendo la legibilidad del texto y una calidad visual adecuada. Muy útil cuando necesitas cumplir un límite de tamaño para enviar por email o subir a una plataforma."
        howItWorks={[
          "Sube el PDF que quieres comprimir (hasta 50 MB).",
          "El sistema optimiza imágenes y estructura interna del documento.",
          "Descarga el PDF comprimido, listo para compartir.",
        ]}
        useCases={[
          { title: "Enviar por email", description: "Reduce el tamaño de un PDF para no superar los límites de adjuntos de tu proveedor de correo." },
          { title: "Subir a portales que limitan el tamaño", description: "Cumple los límites de peso al subir documentación a plataformas de trámites o solicitudes." },
          { title: "Archivar documentos escaneados", description: "Reduce el peso de escaneos con muchas imágenes para ahorrar espacio de almacenamiento." },
          { title: "Compartir presentaciones", description: "Comprime PDFs pesados generados a partir de presentaciones con muchas imágenes." },
        ]}
        faqs={[
          { question: "¿Se pierde calidad visible al comprimir?", answer: "El sistema busca el mejor equilibrio entre tamaño y calidad; en documentos con muchas imágenes de alta resolución puede notarse una ligera reducción de nitidez en las imágenes, no en el texto." },
          { question: "¿Cuánto se reduce el tamaño del archivo?", answer: "Depende del contenido: los PDFs con muchas imágenes suelen comprimirse más que los PDFs de solo texto." },
          { question: "¿Qué tamaño máximo admite?", answer: "Hasta 50 MB por archivo en el plan gratuito." },
          { question: "¿Es gratis?", answer: "Sí, con un límite de 5 usos diarios en el plan gratuito." },
        ]}
      />
    </ToolLayout>
  );
}
