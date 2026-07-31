import type { Metadata } from "next";
import ToolLayout from "@/components/tools/ToolLayout";
import TextProcessor from "@/components/tools/TextProcessor";
import ToolContent from "@/components/tools/ToolContent";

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

      <ToolContent
        heading="Analiza cualquier contrato con IA"
        intro="Pega el texto de un contrato y recibe un resumen claro de sus puntos clave: qué obligaciones asumes, qué derechos tienes y qué cláusulas merecen atención especial. Está pensado para ayudarte a entender documentos legales redactados en lenguaje técnico, no para sustituir el consejo de un abogado."
        howItWorks={[
          "Pega el texto del contrato (hasta 8.000 caracteres).",
          "Selecciona el tipo de contrato para un análisis más preciso.",
          "Recibe un resumen en lenguaje claro con los puntos más relevantes.",
        ]}
        useCases={[
          { title: "Antes de firmar un alquiler", description: "Entiende las condiciones de fianza, duración y penalizaciones antes de firmar." },
          { title: "Revisar un contrato laboral", description: "Comprende cláusulas sobre periodo de prueba, jornada o no competencia." },
          { title: "Contratos con freelancers o proveedores", description: "Revisa condiciones de pago, plazos y responsabilidades antes de aceptar." },
          { title: "Compraventa de bienes", description: "Identifica garantías, plazos de entrega y condiciones de devolución." },
        ]}
        faqs={[
          { question: "¿Esto sustituye a un abogado?", answer: "No. Es una herramienta de apoyo para entender el lenguaje del contrato; para decisiones legales importantes, consulta siempre con un profesional del derecho." },
          { question: "¿Es seguro pegar un contrato con mis datos?", answer: "El texto se procesa únicamente para generar el análisis solicitado. Consulta nuestra política de privacidad para más información." },
          { question: "¿Detecta cláusulas abusivas?", answer: "Señala cláusulas que suelen requerir atención, pero la valoración legal definitiva de si una cláusula es abusiva corresponde a un profesional o a los tribunales." },
          { question: "¿Cuántos análisis puedo hacer gratis?", answer: "3 usos diarios en el plan gratuito." },
        ]}
      />
    </ToolLayout>
  );
}
