import type { Metadata } from "next";
import ToolLayout from "@/components/tools/ToolLayout";
import FilePdfProcessor from "@/components/tools/FilePdfProcessor";
import ToolContent from "@/components/tools/ToolContent";

export const metadata: Metadata = {
  title: "JPG a PDF Gratis — Convierte Imágenes a PDF",
  description: "Convierte imágenes JPG, PNG a PDF en segundos. Gratis y sin registro.",
};

export default function JpgAPdfPage() {
  return (
    <ToolLayout toolId="jpg-a-pdf">
      <FilePdfProcessor
        toolId="jpg-a-pdf"
        title="JPG a PDF"
        description="Convierte imágenes JPG o PNG a un documento PDF"
        icon="🖼️"
        accept=".jpg,.jpeg,.png,.webp"
        acceptLabel="JPG, PNG · puedes seleccionar varias"
        buttonLabel="Convertir a PDF"
        apiEndpoint="/api/pdf/jpg-a-pdf"
        outputFilename="imagenes.pdf"
        outputMime="application/pdf"
        multiple={true}
      />

      <ToolContent
        heading="Convertir imágenes JPG o PNG a PDF"
        intro="Convierte una o varias imágenes (JPG, PNG o WebP) en un único documento PDF, en el orden que elijas. Útil para digitalizar documentos fotografiados con el móvil o para agrupar varias imágenes en un archivo fácil de compartir."
        howItWorks={[
          "Selecciona una o varias imágenes JPG, PNG o WebP.",
          "El sistema las combina en un documento PDF respetando el orden.",
          "Descarga el PDF final con todas las imágenes incluidas.",
        ]}
        useCases={[
          { title: "Digitalizar documentos fotografiados", description: "Convierte fotos de un DNI, contrato o factura tomadas con el móvil en un PDF listo para enviar." },
          { title: "Crear un dossier visual", description: "Agrupa varias imágenes de un proyecto o portfolio en un único PDF." },
          { title: "Enviar comprobantes", description: "Convierte capturas de pantalla de pagos o reservas a formato PDF." },
          { title: "Preparar entregas académicas", description: "Combina fotos de ejercicios resueltos a mano en un solo PDF para entregar." },
        ]}
        faqs={[
          { question: "¿Puedo combinar varias imágenes en un solo PDF?", answer: "Sí, puedes seleccionar varias imágenes a la vez y se combinarán en un único documento, una imagen por página." },
          { question: "¿Qué formatos de imagen admite?", answer: "JPG, JPEG, PNG y WebP." },
          { question: "¿Se ajusta automáticamente el tamaño de página?", answer: "Sí, cada imagen se adapta al formato de página del PDF manteniendo su proporción original." },
          { question: "¿Cuántas conversiones puedo hacer gratis?", answer: "5 al día en el plan gratuito." },
        ]}
      />
    </ToolLayout>
  );
}
