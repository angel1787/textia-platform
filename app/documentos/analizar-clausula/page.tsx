import type { Metadata } from "next";
import ToolLayout from "@/components/tools/ToolLayout";
import TextProcessor from "@/components/tools/TextProcessor";
import ToolContent from "@/components/tools/ToolContent";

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
        maxChars={3000}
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

      <ToolContent
        heading="Analiza una cláusula contractual concreta"
        intro="A diferencia de un análisis de contrato completo, esta herramienta se centra en una única cláusula: te explica qué significa exactamente, qué obligación o derecho genera, y qué aspectos conviene tener en cuenta antes de aceptarla."
        howItWorks={[
          "Pega el texto de la cláusula que te preocupa o no entiendes.",
          "Selecciona el tipo de cláusula para un análisis más preciso.",
          "Recibe una explicación clara de sus implicaciones.",
        ]}
        useCases={[
          { title: "Cláusulas de no competencia", description: "Entiende durante cuánto tiempo y en qué condiciones limitan tu actividad tras dejar un empleo." },
          { title: "Cláusulas de confidencialidad", description: "Comprende qué información estás obligado a no compartir y durante cuánto tiempo." },
          { title: "Penalizaciones por incumplimiento", description: "Descubre qué consecuencias económicas puede tener no cumplir un plazo o condición." },
          { title: "Cláusulas laborales específicas", description: "Analiza condiciones sobre horario, movilidad geográfica o exclusividad." },
        ]}
        faqs={[
          { question: "¿En qué se diferencia del analizador de contratos completo?", answer: "Esta herramienta está pensada para revisar una sola cláusula en detalle, mientras que el analizador de contratos revisa el documento completo." },
          { question: "¿Me dice si la cláusula es legal?", answer: "Ofrece una explicación de su significado e implicaciones habituales, pero la validez legal definitiva de una cláusula debe valorarla un profesional del derecho." },
          { question: "¿Puedo analizar varias cláusulas seguidas?", answer: "Sí, puedes repetir el análisis con cada cláusula que quieras revisar, dentro del límite diario de tu plan." },
          { question: "¿Cuántos análisis puedo hacer gratis?", answer: "3 usos diarios en el plan gratuito." },
        ]}
      />
    </ToolLayout>
  );
}
