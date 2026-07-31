import type { Metadata } from "next";
import ToolLayout from "@/components/tools/ToolLayout";
import TextProcessor from "@/components/tools/TextProcessor";
import ToolContent from "@/components/tools/ToolContent";

export const metadata: Metadata = {
  title: "Corrector de Texto Gratis — Corrige Ortografía y Gramática",
  description:
    "Corrige ortografía, gramática y estilo con IA. Ideal para emails, trabajos académicos y contenido profesional.",
};

export default function CorrectorPage() {
  return (
    <ToolLayout toolId="corrector">
      <TextProcessor
        toolId="corrector"
        title="Corrector de Texto"
        description="Corrige ortografía, gramática y estilo automáticamente"
        icon="✏️"
        placeholder="Pega aquí el texto que quieres corregir…"
        buttonLabel="Corregir texto"
        apiEndpoint="/api/corregir"
      />

      <ToolContent
        heading="Corrector de texto con inteligencia artificial en español"
        intro="El corrector de texto de TextIA analiza tu redacción y detecta errores de ortografía, concordancia gramatical, puntuación y estilo. A diferencia de un corrector ortográfico básico, entiende el contexto de la frase, por lo que también sugiere mejoras de claridad y fluidez sin cambiar el significado de lo que has escrito."
        howItWorks={[
          "Pega o escribe el texto que quieres revisar en el cuadro de la herramienta.",
          "El sistema analiza ortografía, gramática, puntuación y coherencia del texto de forma automática.",
          "Recibes el texto corregido, listo para copiar y usar donde lo necesites.",
        ]}
        useCases={[
          {
            title: "Trabajos académicos y TFG",
            description:
              "Revisa ensayos, trabajos de fin de grado y artículos antes de entregarlos, eliminando erratas y errores de concordancia.",
          },
          {
            title: "Emails y comunicación profesional",
            description:
              "Asegúrate de que tus correos y documentos de trabajo transmiten una imagen cuidada y sin faltas.",
          },
          {
            title: "Contenido para redes sociales y blogs",
            description:
              "Corrige publicaciones y artículos antes de publicarlos para mantener un tono profesional y coherente.",
          },
          {
            title: "Textos en español para no nativos",
            description:
              "Útil para quienes escriben en español como segunda lengua y quieren asegurarse de que la gramática es correcta.",
          },
        ]}
        faqs={[
          {
            question: "¿El corrector de texto de TextIA es gratuito?",
            answer:
              "Sí, puedes corregir texto de forma gratuita con un límite diario de usos. Si necesitas uso ilimitado, TextIA Pro elimina ese límite.",
          },
          {
            question: "¿Qué tipo de errores detecta?",
            answer:
              "Detecta errores ortográficos, de concordancia de género y número, puntuación, tildes y también sugiere mejoras de estilo y claridad cuando una frase resulta confusa o repetitiva.",
          },
          {
            question: "¿Mis textos se guardan o se comparten?",
            answer:
              "No. El texto se procesa únicamente para generar la corrección y no se utiliza con otros fines. Puedes consultar más detalles en nuestra política de privacidad.",
          },
          {
            question: "¿Funciona con textos largos?",
            answer:
              "Sí, aunque para textos muy extensos recomendamos dividirlos en secciones para obtener correcciones más precisas.",
          },
        ]}
      />
    </ToolLayout>
  );
}
