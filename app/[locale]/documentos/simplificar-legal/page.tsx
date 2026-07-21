import type { Metadata } from "next";
import ToolLayout from "@/components/tools/ToolLayout";
import TextProcessor from "@/components/tools/TextProcessor";

export const metadata: Metadata = {
  title: "Simplificador de Documentos Legales — Entiende Cualquier Contrato",
  description: "Simplifica documentos legales complejos a lenguaje claro y comprensible con IA. Gratis y en español.",
};

export default function SimplificarLegalPage() {
  return (
    <ToolLayout toolId="simplificar-legal">
      <TextProcessor
        toolId="simplificar-legal"
        title="Simplificador Legal"
        description="Traduce documentos legales al español claro y comprensible"
        icon="⚖️"
        placeholder="Pega aquí el texto del documento legal que quieres simplificar…"
        buttonLabel="Simplificar documento"
        apiEndpoint="/api/legal/simplificar"
        maxChars={9000}
        outputLabel="Explicación en lenguaje claro"
        optionDefs={[
          {
            key: "tipo",
            label: "Tipo de documento",
            options: [
              { value: "documento legal", label: "Documento general" },
              { value: "contrato de trabajo", label: "Contrato laboral" },
              { value: "contrato de alquiler", label: "Contrato de alquiler" },
              { value: "póliza de seguro", label: "Póliza de seguro" },
              { value: "cláusula contractual", label: "Cláusula específica" },
              { value: "hipoteca", label: "Hipoteca" },
            ],
          },
        ]}
      />
    </ToolLayout>
  );
}
