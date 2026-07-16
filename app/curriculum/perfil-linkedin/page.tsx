import type { Metadata } from "next";
import ToolLayout from "@/components/tools/ToolLayout";
import TextProcessor from "@/components/tools/TextProcessor";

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
    </ToolLayout>
  );
}
