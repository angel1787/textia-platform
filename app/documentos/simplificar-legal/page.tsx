import type { Metadata } from "next";
import ToolLayout from "@/components/tools/ToolLayout";
import TextProcessor from "@/components/tools/TextProcessor";
import ToolContent from "@/components/tools/ToolContent";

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
        maxChars={8000}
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

      <ToolContent
        heading="Simplifica textos legales a lenguaje claro"
        intro="Traduce el lenguaje jurídico complejo de cualquier documento legal a un español sencillo y comprensible, sin perder el significado ni los matices importantes. Útil para pólizas de seguro, condiciones generales, contratos y cualquier texto redactado en jerga legal difícil de entender."
        howItWorks={[
          "Pega el texto legal que quieres entender.",
          "Selecciona el tipo de documento para ajustar el análisis.",
          "Recibe una explicación en lenguaje sencillo de lo que dice el texto.",
        ]}
        useCases={[
          { title: "Pólizas de seguro", description: "Entiende qué cubre realmente tu seguro y qué exclusiones tiene." },
          { title: "Condiciones generales de servicios", description: "Comprende a qué te comprometes al aceptar los términos de una app o servicio." },
          { title: "Documentos administrativos", description: "Descifra el lenguaje burocrático de notificaciones o resoluciones oficiales." },
          { title: "Estudiantes de derecho", description: "Como apoyo para entender más rápido textos legales complejos durante el estudio." },
        ]}
        faqs={[
          { question: "¿Reemplaza el asesoramiento legal profesional?", answer: "No, es una herramienta de comprensión de textos, no un sustituto del consejo de un abogado para decisiones importantes." },
          { question: "¿Qué tipos de documentos puedo simplificar?", answer: "Contratos, pólizas, condiciones generales, cláusulas específicas o cualquier texto legal en español." },
          { question: "¿Se mantiene el significado original?", answer: "Sí, el objetivo es explicar el mismo contenido con palabras más sencillas, sin cambiar lo que el documento realmente dice." },
          { question: "¿Cuántos usos tengo gratis?", answer: "3 usos diarios en el plan gratuito." },
        ]}
      />
    </ToolLayout>
  );
}
