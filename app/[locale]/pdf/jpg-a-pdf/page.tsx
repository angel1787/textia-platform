import type { Metadata } from "next";
import ToolLayout from "@/components/tools/ToolLayout";
import FilePdfProcessor from "@/components/tools/FilePdfProcessor";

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
    </ToolLayout>
  );
}
