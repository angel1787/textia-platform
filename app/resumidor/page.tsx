import type { Metadata } from "next";
import ToolLayout from "@/components/tools/ToolLayout";
import TextProcessor from "@/components/tools/TextProcessor";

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
    </ToolLayout>
  );
}
