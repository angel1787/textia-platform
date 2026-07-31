import type { Metadata } from "next";
import ToolLayout from "@/components/tools/ToolLayout";
import TextProcessor from "@/components/tools/TextProcessor";
import ToolContent from "@/components/tools/ToolContent";

export const metadata: Metadata = {
  title: "Parafraseador Online Gratis — Reescribe Cualquier Texto",
  description: "Parafrasea textos en español con IA. Elige entre modo formal, simple, creativo o breve. Gratis y sin registro.",
};

export default function ParafraseadorPage() {
  return (
    <ToolLayout toolId="parafraseador">
      <TextProcessor
        toolId="parafraseador"
        title="Parafraseador"
        description="Reescribe textos manteniendo el significado original"
        icon="🔄"
        placeholder="Escribe o pega aquí el texto que quieres parafrasear…"
        buttonLabel="Parafrasear"
        apiEndpoint="/api/parafrasear"
        optionDefs={[
          {
            key: "mode",
            label: "Estilo",
            options: [
              { value: "formal", label: "Formal" },
              { value: "simple", label: "Simple" },
              { value: "creativo", label: "Creativo" },
              { value: "corto", label: "Más breve" },
            ],
          },
        ]}
      />

      <ToolContent
        heading="Parafraseador de textos con IA"
        intro="El parafraseador reescribe cualquier texto conservando su significado original pero cambiando la redacción, el vocabulario y la estructura de las frases. Es útil cuando necesitas decir lo mismo de otra forma: para evitar repeticiones, adaptar el tono a un contexto distinto o simplemente mejorar la fluidez de un texto."
        howItWorks={[
          "Escribe o pega el texto que quieres reescribir.",
          "Elige el estilo de salida: formal, simple, creativo o más breve.",
          "Recibe una versión reescrita manteniendo el mensaje original.",
        ]}
        useCases={[
          { title: "Evitar la autoplagio", description: "Reescribe ideas de trabajos anteriores para adaptarlas a un nuevo contexto sin repetir literalmente el texto." },
          { title: "Adaptar el tono", description: "Convierte un texto informal en formal (o viceversa) según a quién vaya dirigido." },
          { title: "Mejorar la claridad", description: "Simplifica frases largas o complejas para que sean más fáciles de entender." },
          { title: "Variar contenido para redes", description: "Genera varias versiones de un mismo mensaje para distintas publicaciones." },
        ]}
        faqs={[
          { question: "¿El parafraseador es lo mismo que un traductor?", answer: "No, el parafraseador reescribe texto en el mismo idioma cambiando la redacción, no traduce entre idiomas distintos." },
          { question: "¿Puedo elegir cuánto cambia el texto?", answer: "Sí, mediante los cuatro modos disponibles: formal, simple, creativo (cambios más notables) y breve (versión resumida)." },
          { question: "¿Sirve para trabajos académicos?", answer: "Puede ayudarte a mejorar la redacción, pero recuerda siempre citar tus fuentes originales y revisar las normas de tu institución sobre el uso de herramientas de IA." },
          { question: "¿Hay límite de caracteres?", answer: "El plan gratuito permite 5 usos diarios. Para textos más largos o uso ilimitado, consulta los planes Pro." },
        ]}
      />
    </ToolLayout>
  );
}
