import type { Metadata } from "next";
import ToolLayout from "@/components/tools/ToolLayout";
import FilePdfProcessor from "@/components/tools/FilePdfProcessor";
import ToolContent from "@/components/tools/ToolContent";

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

      <ToolContent
        heading="Convertir PDF a Word online"
        intro="Este conversor transforma archivos PDF en documentos Word (.docx) totalmente editables, conservando en la medida de lo posible el formato original: párrafos, listas y estructura del texto. Útil cuando necesitas modificar un PDF que no puedes editar directamente."
        howItWorks={[
          "Sube tu archivo PDF (hasta 20 MB).",
          "El sistema extrae el texto y la estructura del documento.",
          "Descarga el resultado como archivo .docx editable en Word, Google Docs o LibreOffice.",
        ]}
        useCases={[
          { title: "Editar contratos o formularios", description: "Convierte un PDF recibido para poder modificar su contenido en Word." },
          { title: "Reutilizar contenido de informes", description: "Extrae texto de informes en PDF para reutilizarlo en nuevos documentos." },
          { title: "Corregir documentos escaneados", description: "Convierte PDFs con texto seleccionable a un formato editable para corregir errores." },
          { title: "Adaptar plantillas", description: "Convierte una plantilla en PDF a Word para personalizarla con tus propios datos." },
        ]}
        faqs={[
          { question: "¿Se mantiene el formato original?", answer: "El sistema intenta conservar párrafos, listas y estructura general, aunque PDFs muy complejos (con muchas columnas o elementos gráficos) pueden requerir ajustes manuales tras la conversión." },
          { question: "¿Funciona con PDFs escaneados (imágenes)?", answer: "Funciona mejor con PDFs que contienen texto seleccionable. Los PDFs escaneados como imagen pueden dar resultados limitados." },
          { question: "¿Es seguro subir mis documentos?", answer: "Los archivos se procesan únicamente para realizar la conversión solicitada. Consulta nuestra política de privacidad para más detalles." },
          { question: "¿Cuál es el tamaño máximo permitido?", answer: "20 MB por archivo en el plan gratuito." },
        ]}
      />
    </ToolLayout>
  );
}
