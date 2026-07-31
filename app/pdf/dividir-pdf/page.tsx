import type { Metadata } from "next";
import ToolLayout from "@/components/tools/ToolLayout";
import FilePdfProcessor from "@/components/tools/FilePdfProcessor";
import ToolContent from "@/components/tools/ToolContent";

export const metadata: Metadata = {
  title: "Dividir PDF Gratis — Separa Páginas de tu PDF Online",
  description: "Divide un PDF en páginas individuales o rangos de páginas. Gratis, rápido y sin registro.",
};

export default function DividirPdfPage() {
  return (
    <ToolLayout toolId="dividir-pdf">
      <FilePdfProcessor
        toolId="dividir-pdf"
        title="Dividir PDF"
        description="Separa un PDF en páginas individuales o rangos específicos"
        icon="✂️"
        accept=".pdf"
        acceptLabel="PDF · máx. 30 MB"
        buttonLabel="Dividir PDF"
        apiEndpoint="/api/pdf/dividir"
        outputFilename="paginas.pdf"
        outputMime="application/pdf"
      />

      <ToolContent
        heading="Dividir un PDF en páginas o rangos"
        intro="Separa un documento PDF en páginas individuales o en los rangos de páginas que necesites, sin perder calidad. Ideal cuando solo necesitas compartir una parte concreta de un documento largo."
        howItWorks={[
          "Sube el PDF que quieres dividir (hasta 30 MB).",
          "Indica las páginas o el rango que quieres extraer.",
          "Descarga el nuevo PDF con solo esas páginas.",
        ]}
        useCases={[
          { title: "Extraer una sección de un informe", description: "Comparte solo el capítulo o anexo que le interesa a otra persona, sin enviar el documento completo." },
          { title: "Separar un PDF escaneado por documentos", description: "Divide un escaneo múltiple en documentos individuales." },
          { title: "Reducir el tamaño para enviar por email", description: "Extrae solo las páginas necesarias cuando el archivo completo es demasiado pesado." },
          { title: "Organizar archivos administrativos", description: "Separa facturas o contratos que fueron escaneados juntos en un único PDF." },
        ]}
        faqs={[
          { question: "¿Puedo elegir páginas no consecutivas?", answer: "Sí, puedes especificar tanto rangos continuos (por ejemplo, páginas 2 a 5) como páginas sueltas." },
          { question: "¿El PDF original se modifica?", answer: "No, se genera un nuevo archivo; el PDF que subes no se ve alterado." },
          { question: "¿Qué tamaño máximo admite?", answer: "Hasta 30 MB por archivo en el plan gratuito." },
          { question: "¿Cuántas veces puedo usarlo al día?", answer: "5 usos diarios gratis; los planes Pro eliminan ese límite." },
        ]}
      />
    </ToolLayout>
  );
}
