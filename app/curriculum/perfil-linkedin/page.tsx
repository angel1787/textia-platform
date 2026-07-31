import type { Metadata } from "next";
import ToolLayout from "@/components/tools/ToolLayout";
import TextProcessor from "@/components/tools/TextProcessor";
import ToolContent from "@/components/tools/ToolContent";

export const metadata: Metadata = {
  title: "Optimizador de LinkedIn — Mejora tu Perfil con IA",
  description: "Optimiza tu perfil de LinkedIn con inteligencia artificial. Mejora tu titular, resumen y experiencias para atraer a más reclutadores.",
};

export default function PerfilLinkedInPage() {
  return (
    <ToolLayout toolId="perfil-linkedin">
      <TextProcessor
        toolId="perfil-linkedin"
        title="Optimizador de LinkedIn"
        description="Mejora tu perfil de LinkedIn con IA para atraer más reclutadores"
        icon="💼"
        placeholder="Pega aquí el texto de tu perfil de LinkedIn (titular, resumen, experiencias…) y dinos qué tipo de trabajo buscas."
        buttonLabel="Optimizar perfil"
        apiEndpoint="/api/cv/generar"
        maxChars={3000}
        outputLabel="Perfil optimizado"
        optionDefs={[
          {
            key: "tipo",
            label: "Enfoque",
            options: [
              { value: "linkedin-general", label: "Perfil general" },
              { value: "linkedin-tech", label: "Tecnología / IT" },
              { value: "linkedin-marketing", label: "Marketing" },
              { value: "linkedin-ventas", label: "Ventas / Comercial" },
              { value: "linkedin-directivo", label: "Directivo / Management" },
            ],
          },
        ]}
      />

      <ToolContent
        heading="Optimiza tu perfil de LinkedIn con IA"
        intro="Un perfil de LinkedIn bien redactado marca la diferencia frente a los reclutadores. Esta herramienta analiza el texto de tu titular, resumen y experiencia, y te propone una versión optimizada: más clara, con mejores palabras clave para tu sector y un tono que transmite seguridad profesional."
        howItWorks={[
          "Pega el texto actual de tu perfil (titular, resumen o experiencias).",
          "Elige el enfoque que mejor encaje con tu sector: tecnología, marketing, ventas o dirección.",
          "Recibe una versión optimizada lista para copiar en tu perfil de LinkedIn.",
        ]}
        useCases={[
          { title: "Buscar nuevo empleo", description: "Mejora tu titular y resumen para aparecer en más búsquedas de reclutadores." },
          { title: "Cambio de sector", description: "Reformula tu experiencia destacando las habilidades relevantes para el nuevo sector al que quieres orientarte." },
          { title: "Freelance y autónomos", description: "Redacta un perfil que comunique claramente los servicios que ofreces." },
          { title: "Networking profesional", description: "Un perfil claro y bien escrito genera más confianza al conectar con nuevos contactos." },
        ]}
        faqs={[
          { question: "¿Puedo optimizar solo el titular?", answer: "Sí, puedes pegar únicamente el titular o cualquier sección concreta de tu perfil." },
          { question: "¿La IA inventa experiencia que no tengo?", answer: "No, la herramienta reformula la información que tú proporcionas; no debes usarla para añadir datos falsos a tu perfil." },
          { question: "¿Sirve para perfiles en otros idiomas?", answer: "Está optimizada para perfiles en español." },
          { question: "¿Cuántos usos tengo gratis?", answer: "3 usos diarios en el plan gratuito para herramientas de empleo." },
        ]}
      />
    </ToolLayout>
  );
}
