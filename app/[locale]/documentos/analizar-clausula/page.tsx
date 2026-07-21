import type { Metadata } from "next";
import ToolLayout from "@/components/tools/ToolLayout";
import TextProcessor from "@/components/tools/TextProcessor";

export const metadata: Metadata = {
  title: "Analizador de Cláusulas — Entiende Cada Cláusula de tu Contrato",
  description: "Analiza cláusulas contractuales individuales con IA. Detecta riesgos y entiende tus obligaciones en segundos.",
};

export default function AnalizarClausulaPage() {
  return (
    <ToolLayout toolId="analizar-clausula">
      <TextProcessor
        toolId="analizar-clausula"
        title="Analizador de Cláusulas"
        description="Pega una cláusula y la IA te explica qué significa y sus implicaciones"
        icon="🔎"
        placeholder="Pega aquí la cláusula que quieres analizar…"
        buttonLabel="Analizar cláusula"
        apiEndpoint="/api/legal/simplificar"
        maxChars={9000}
        outputLabel="Análisis de la cláusula"
        optionDefs={[
          {
            key: "tipo",
            label: "Tipo",
            options: [
              { value: "cláusula contractual", label: "Cláusula general" },
              { value: "cláusula laboral", label: "Cláusula laboral" },
              { value: "cláusula de penalización", label: "Penalización" },
              { value: "cláusula de confidencialidad", label: "Confidencialidad" },
              { value: "cláusula de no competencia", label: "No competencia" },
            ],
          },
        ]}
      />
    </ToolLayout>
  );
}
