import type { Metadata } from "next";
import ToolLayout from "@/components/tools/ToolLayout";
import TextProcessor from "@/components/tools/TextProcessor";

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
    </ToolLayout>
  );
}
