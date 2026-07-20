import type { Metadata } from "next";
import ToolLayout from "@/components/tools/ToolLayout";
import TextProcessor from "@/components/tools/TextProcessor";

export const metadata: Metadata = {
  title: "Analizador de Contratos Gratis — Entiende tu Contrato con IA",
  description: "Analiza contratos en español con inteligencia artificial. Obtén un resumen claro de los puntos clave, obligaciones y advertencias importantes.",
};

export default function AnalizarContratoPage() {
  return (
    <ToolLayout toolId="analizar-contrato">
      <TextProcessor
        toolId="analizar-contrato"
        title="Analizador de Contratos"
        description="Entiende cualquier contrato en lenguaje claro y sencillo"
        icon="📑"
        placeholder="Pega aquí el texto de tu contrato para analizarlo…"
        buttonLabel="Analizar contrato"
        apiEndpoint="/api/legal/simplificar"
        maxChars={8000}
        outputLabel="Análisis del contrato"
        optionDefs={[
          {
            key: "tipo",
            label: "Tipo de documento",
            options: [
              { value: "contrato de trabajo", label: "Contrato laboral" },
              { value: "contrato de alquiler", label: "Contrato de alquiler" },
              { value: "contrato de servicios", label: "Contrato de servicios" },
              { value: "contrato de compraventa", label: "Compraventa" },
              { value: "documento legal", label: "Otro documento" },
            ],
          },
        ]}
      />
    </ToolLayout>
  );
}
