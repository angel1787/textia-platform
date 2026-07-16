import type { Metadata } from "next";
import ToolLayout from "@/components/tools/ToolLayout";
import TextProcessor from "@/components/tools/TextProcessor";

export const metadata: Metadata = {
  title: "Corrector de Texto Gratis — Corrige Ortografía y Gramática",
  description: "Corrige ortografía, gramática y estilo con IA. Ideal para emails, trabajos académicos y contenido profesional.",
};

export default function CorrectorPage() {
  return (
    <ToolLayout toolId="corrector">
      <TextProcessor
        toolId="corrector"
        title="Corrector de Texto"
        description="Corrige ortografía, gramática y estilo automáticamente"
        icon="✏️"
        placeholder="Pega aquí el texto que quieres corregir…"
        buttonLabel="Corregir texto"
        apiEndpoint="/api/corregir"
      />
    </ToolLayout>
  );
}
