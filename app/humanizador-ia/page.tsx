import type { Metadata } from "next";
import ToolLayout from "@/components/tools/ToolLayout";
import TextProcessor from "@/components/tools/TextProcessor";
import ToolContent from "@/components/tools/ToolContent";

export const metadata: Metadata = {
  title: "Humanizador IA — Convierte Texto de IA a Texto Humano",
  description: "Humaniza textos generados por ChatGPT, Gemini o cualquier IA. Gratis, sin registro y en segundos. El humanizador IA más avanzado en español.",
};

export default function HumanizadorPage() {
  return (
    <ToolLayout toolId="humanizador">
      <TextProcessor
        toolId="humanizador"
        title="Humanizador IA"
        description="Convierte texto generado por IA en texto natural y humano"
        icon="✨"
        placeholder="Pega aquí el texto generado por ChatGPT, Gemini u otra IA…"
        buttonLabel="Humanizar texto"
        apiEndpoint="/api/humanizar"
        maxChars={5000}
        optionDefs={[
          {
            key: "tone",
            label: "Tono",
            options: [
              { value: "natural", label: "Natural" },
              { value: "profesional", label: "Profesional" },
              { value: "academico", label: "Académico" },
              { value: "casual", label: "Casual" },
            ],
          },
        ]}
      />

      <ToolContent
        heading="Humanizador de texto IA en español"
        intro="Nuestro humanizador transforma automáticamente cualquier texto generado por modelos como ChatGPT, Gemini o Claude en un texto que suena natural y humano. Analiza patrones típicos de la IA —estructuras demasiado formales, vocabulario repetitivo, frases largas y simétricas— y los reescribe aplicando variaciones propias del español hablado y escrito por personas."
        howItWorks={[
          "Pega el texto generado por IA que quieres humanizar.",
          "Elige el tono que mejor encaje: natural, profesional, académico o casual.",
          "El sistema reescribe el texto variando la longitud de las frases y el vocabulario, reduciendo los patrones típicos de la IA.",
        ]}
        useCases={[
          { title: "Trabajos y ensayos académicos", description: "Reduce los patrones detectables por herramientas antiplagio/anti-IA cuando usas un borrador de IA como punto de partida." },
          { title: "Contenido de blog y web", description: "Da un tono más cercano a artículos generados con IA antes de publicarlos." },
          { title: "Redes sociales", description: "Convierte respuestas de IA en publicaciones que suenan como escritas por una persona real." },
          { title: "Emails y mensajes", description: "Humaniza borradores generados con IA para que mantengan tu voz personal." },
        ]}
        faqs={[
          { question: "¿El humanizador garantiza pasar cualquier detector de IA?", answer: "Reduce significativamente los patrones típicos de texto generado por IA, pero ningún humanizador puede garantizar al 100% superar todos los detectores existentes, ya que estos también evolucionan constantemente." },
          { question: "¿Cambia el significado de mi texto?", answer: "No. El objetivo es reescribir la forma, no el contenido: la información y las ideas originales se mantienen intactas." },
          { question: "¿Cuántas veces puedo usarlo gratis?", answer: "El plan gratuito permite 5 usos diarios con hasta 5.000 caracteres por texto. Para uso ilimitado están los planes Pro." },
          { question: "¿En qué se diferencia de un simple parafraseador?", answer: "El parafraseador se centra en reescribir manteniendo el significado; el humanizador está optimizado específicamente para eliminar los patrones de escritura característicos de los modelos de IA." },
        ]}
      />
    </ToolLayout>
  );
}
