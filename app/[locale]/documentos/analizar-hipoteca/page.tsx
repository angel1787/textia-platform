import type { Metadata } from "next";
import ToolLayout from "@/components/tools/ToolLayout";
import TextProcessor from "@/components/tools/TextProcessor";

export const metadata: Metadata = {
  title: "Analizador de Hipotecas — Entiende tu Hipoteca con IA",
  description: "Analiza tu hipoteca con inteligencia artificial. Detecta cláusulas abusivas, entiende el TAE y conoce tus derechos.",
};

export default function AnalizarHipotecaPage() {
  return (
    <ToolLayout toolId="analizar-hipoteca">
      <TextProcessor
        toolId="analizar-hipoteca"
        title="Analizador de Hipotecas"
        description="Entiende tu hipoteca sin tecnicismos. La IA detecta lo más importante"
        icon="🏠"
        placeholder="Pega aquí el texto de tu hipoteca o la sección que quieres analizar…"
        buttonLabel="Analizar hipoteca"
        apiEndpoint="/api/legal/simplificar"
        maxChars={9000}
        outputLabel="Análisis de tu hipoteca"
        optionDefs={[
          {
            key: "tipo",
            label: "Sección",
            options: [
              { value: "hipoteca", label: "Hipoteca completa" },
              { value: "cláusula hipotecaria", label: "Cláusula específica" },
              { value: "condiciones generales hipoteca", label: "Condiciones generales" },
            ],
          },
        ]}
      />
    </ToolLayout>
  );
}
