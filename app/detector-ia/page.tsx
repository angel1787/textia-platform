import type { Metadata } from "next";
import ToolLayout from "@/components/tools/ToolLayout";
import TextProcessor from "@/components/tools/TextProcessor";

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
    </ToolLayout>
  );
}
