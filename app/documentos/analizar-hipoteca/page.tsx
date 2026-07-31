import type { Metadata } from "next";
import ToolLayout from "@/components/tools/ToolLayout";
import TextProcessor from "@/components/tools/TextProcessor";
import ToolContent from "@/components/tools/ToolContent";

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
        maxChars={8000}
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

      <ToolContent
        heading="Entiende tu hipoteca con inteligencia artificial"
        intro="Las escrituras hipotecarias suelen incluir términos técnicos como TAE, TIN, cláusula suelo o comisión de apertura, que no siempre resultan fáciles de entender. Esta herramienta explica en lenguaje claro qué significan las condiciones de tu hipoteca y qué aspectos conviene revisar con atención."
        howItWorks={[
          "Pega el texto de tu hipoteca completa o de la sección que te interese.",
          "Elige si quieres analizar el documento completo o una cláusula concreta.",
          "Recibe una explicación clara de las condiciones y posibles puntos de atención.",
        ]}
        useCases={[
          { title: "Antes de firmar la hipoteca", description: "Comprende las condiciones finales antes de la firma en notaría." },
          { title: "Comparar ofertas de distintos bancos", description: "Entiende mejor las diferencias entre condiciones de varias entidades." },
          { title: "Revisar una hipoteca ya firmada", description: "Aclara dudas sobre condiciones que no entendiste bien en su momento." },
          { title: "Detectar cláusulas para consultar con un experto", description: "Identifica qué puntos merece la pena llevar a un abogado especializado en derecho hipotecario." },
        ]}
        faqs={[
          { question: "¿Sustituye la revisión de un notario o abogado?", answer: "No. La revisión notarial y, si lo consideras necesario, el asesoramiento de un abogado especializado siguen siendo imprescindibles antes de firmar una hipoteca." },
          { question: "¿Explica el TAE y el TIN?", answer: "Sí, la herramienta explica en lenguaje sencillo los términos financieros más habituales que aparecen en una escritura hipotecaria." },
          { question: "¿Detecta cláusulas suelo u otras cláusulas polémicas?", answer: "Señala cláusulas de este tipo si aparecen en el texto analizado, pero su validez legal debe confirmarla siempre un profesional." },
          { question: "¿Cuántos análisis puedo hacer gratis?", answer: "3 usos diarios en el plan gratuito." },
        ]}
      />
    </ToolLayout>
  );
}
