import type { Metadata } from "next";
import ToolLayout from "@/components/tools/ToolLayout";
import TextProcessor from "@/components/tools/TextProcessor";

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
        maxChars={9000}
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

      {/* SEO content */}
      <article className="mt-10 prose prose-sm prose-slate dark:prose-invert max-w-none">
        <h2>¿Qué es el Humanizador IA de TextIA?</h2>
        <p>
          Nuestro humanizador de texto con inteligencia artificial transforma automáticamente
          cualquier texto generado por modelos como ChatGPT, Gemini o Claude en texto que suena
          completamente natural y humano. El resultado reduce significativamente la detección de IA
          y mejora la legibilidad general del texto.
        </p>
        <h3>¿Cómo funciona?</h3>
        <p>
          El humanizador analiza patrones típicos de la IA (estructuras demasiado formales,
          vocabulario repetitivo, frases largas y simétricas) y los reescribe aplicando variaciones
          naturales del español: longitudes de frase mixtas, vocabulario más espontáneo y
          conectores naturales.
        </p>
        <h3>Límites del plan gratuito</h3>
        <p>
          El plan gratuito permite hasta 5 humanizaciones diarias, con textos de entre 50 y 1.250 palabras
          cada una. Para uso ilimitado, consulta nuestros <a href="/precios">planes Pro</a>.
        </p>
      </article>
    </ToolLayout>
  );
}
