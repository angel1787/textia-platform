import type { Metadata } from "next";
import ToolLayout from "@/components/tools/ToolLayout";
import TextProcessor from "@/components/tools/TextProcessor";
import ToolContent from "@/components/tools/ToolContent";

export const metadata: Metadata = {
  title: "Resumidor de Textos Online Gratis — Resume con IA",
  description: "Resume cualquier texto o documento en segundos con inteligencia artificial. Gratis y en español.",
};

export default function ResumidorPage() {
  return (
    <ToolLayout toolId="resumidor">
      <TextProcessor
        toolId="resumidor"
        title="Resumidor de Textos"
        description="Genera resúmenes precisos de cualquier texto en segundos"
        icon="📋"
        placeholder="Pega aquí el texto que quieres resumir (artículo, documento, apuntes…)"
        buttonLabel="Resumir texto"
        apiEndpoint="/api/resumir"
        maxChars={10000}
        optionDefs={[
          {
            key: "length",
            label: "Longitud",
            options: [
              { value: "corto", label: "Breve (3-4 líneas)" },
              { value: "largo", label: "Detallado (párrafo)" },
            ],
          },
        ]}
      />

      <ToolContent
        heading="Resumidor de textos con inteligencia artificial"
        intro="El resumidor de TextIA extrae las ideas principales de cualquier texto —artículos, apuntes, informes o documentos largos— y genera un resumen claro en segundos. Identifica los conceptos clave y descarta la información redundante, conservando el sentido original."
        howItWorks={[
          "Pega el texto que quieres resumir (hasta 10.000 caracteres).",
          "Elige si prefieres un resumen breve de 3-4 líneas o uno más detallado en formato párrafo.",
          "Obtén el resumen al instante, listo para copiar.",
        ]}
        useCases={[
          { title: "Estudiar para exámenes", description: "Convierte apuntes largos o capítulos de un libro en un resumen fácil de repasar." },
          { title: "Leer artículos más rápido", description: "Obtén la idea principal de una noticia o artículo largo antes de decidir si leerlo completo." },
          { title: "Resumir informes de trabajo", description: "Extrae los puntos clave de informes extensos para compartir con tu equipo." },
          { title: "Preparar presentaciones", description: "Sintetiza documentación extensa en los puntos que realmente necesitas exponer." },
        ]}
        faqs={[
          { question: "¿Qué tipo de textos puedo resumir?", answer: "Cualquier texto en español: artículos, informes, apuntes, transcripciones o documentos, siempre que no superen los 10.000 caracteres por uso." },
          { question: "¿El resumen es fiel al texto original?", answer: "Sí, el sistema conserva las ideas y datos principales del texto; no añade información que no esté en el original." },
          { question: "¿Puedo subir un PDF directamente?", answer: "En el plan gratuito debes pegar el texto. Los planes Pro permiten subir documentos PDF directamente." },
          { question: "¿Cuántos resúmenes puedo hacer gratis al día?", answer: "5 usos diarios gratuitos. Para uso ilimitado, consulta nuestros planes Pro." },
        ]}
      />
    </ToolLayout>
  );
}
