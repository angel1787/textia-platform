import type { Metadata } from "next";
import ToolLayout from "@/components/tools/ToolLayout";
import TextProcessor from "@/components/tools/TextProcessor";
import ToolContent from "@/components/tools/ToolContent";

export const metadata: Metadata = {
  title: "Detector de IA Gratis — Detecta si un Texto lo Escribió una IA",
  description: "Detecta si un texto fue escrito por ChatGPT, Gemini u otra IA. Análisis gratuito y en español.",
};

export default function DetectorPage() {
  return (
    <ToolLayout toolId="detector">
      <TextProcessor
        toolId="detector"
        title="Detector de IA"
        description="Analiza si un texto fue generado por inteligencia artificial"
        icon="🔍"
        placeholder="Pega aquí el texto que quieres analizar para detectar si es de IA…"
        buttonLabel="Analizar texto"
        apiEndpoint="/api/detectar"
        outputLabel="Análisis"
        showAiScore={true}
      />

      <ToolContent
        heading="Detector de texto generado por IA"
        intro="El detector de IA de TextIA analiza un texto y estima la probabilidad de que haya sido escrito por un modelo de inteligencia artificial como ChatGPT o Gemini. Se fija en patrones lingüísticos característicos: uniformidad en la longitud de las frases, vocabulario predecible y estructuras repetitivas propias de los modelos de lenguaje."
        howItWorks={[
          "Pega el texto que quieres analizar.",
          "El sistema evalúa los patrones lingüísticos del texto.",
          "Recibes una puntuación orientativa sobre la probabilidad de que sea contenido generado por IA.",
        ]}
        useCases={[
          { title: "Profesores y educadores", description: "Obtén una primera señal orientativa sobre trabajos entregados por el alumnado." },
          { title: "Editores de contenido", description: "Revisa si un texto entregado por un colaborador fue redactado con ayuda de IA sin editar." },
          { title: "Verificar tu propio texto", description: "Comprueba si un texto que has humanizado sigue mostrando patrones detectables." },
          { title: "Moderación de contenido", description: "Filtra contribuciones sospechosas en foros, blogs colaborativos o revisiones de pares." },
        ]}
        faqs={[
          { question: "¿Es 100% fiable el detector?", answer: "No. Ningún detector de IA, de ningún proveedor, garantiza una precisión del 100%. El resultado es una estimación orientativa, no una prueba definitiva, y debe usarse como un indicio más, no como única evidencia." },
          { question: "¿Puede dar falsos positivos con texto humano?", answer: "Sí, es posible, especialmente con textos muy estructurados o formales escritos por personas. Por eso recomendamos no tomar el resultado como definitivo." },
          { question: "¿Detecta también texto en inglés?", answer: "La herramienta está optimizada para español, aunque puede analizar otros idiomas con menor precisión." },
          { question: "¿Cuántos análisis puedo hacer gratis?", answer: "5 análisis diarios gratuitos. Los planes Pro ofrecen uso ilimitado." },
        ]}
      />
    </ToolLayout>
  );
}
