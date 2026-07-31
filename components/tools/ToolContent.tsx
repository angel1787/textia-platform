interface FAQItem {
  question: string;
  answer: string;
}

interface UseCase {
  title: string;
  description: string;
}

interface ToolContentProps {
  heading: string;
  intro: string;
  howItWorks: string[];
  useCases: UseCase[];
  faqs: FAQItem[];
}

/**
 * Bloque de contenido editorial para páginas de herramienta.
 * Objetivo: aportar texto original, útil y estructurado alrededor del
 * widget, para cumplir las políticas de calidad de contenido de AdSense
 * (E-E-A-T) y evitar el rechazo por "contenido de poco valor".
 */
export default function ToolContent({
  heading,
  intro,
  howItWorks,
  useCases,
  faqs,
}: ToolContentProps) {
  // JSON-LD FAQPage para SEO/rich snippets, refuerza autoridad del contenido
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <section className="mt-12 space-y-12 border-t border-surface-100 dark:border-surface-800 pt-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <div className="max-w-3xl">
        <h2 className="text-xl font-bold text-surface-900 dark:text-surface-100 mb-3">
          {heading}
        </h2>
        <p className="text-surface-600 dark:text-surface-400 leading-relaxed">
          {intro}
        </p>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-surface-900 dark:text-surface-100 mb-4">
          Cómo funciona
        </h3>
        <ol className="space-y-3 max-w-3xl">
          {howItWorks.map((step, i) => (
            <li key={i} className="flex gap-3 text-surface-600 dark:text-surface-400">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-brand-50 dark:bg-brand-950/50 text-brand-600 dark:text-brand-400 text-xs font-bold flex items-center justify-center">
                {i + 1}
              </span>
              <span className="leading-relaxed">{step}</span>
            </li>
          ))}
        </ol>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-surface-900 dark:text-surface-100 mb-4">
          Casos de uso
        </h3>
        <div className="grid sm:grid-cols-2 gap-4">
          {useCases.map((uc, i) => (
            <div key={i} className="card p-4">
              <h4 className="font-semibold text-sm text-surface-900 dark:text-surface-100 mb-1.5">
                {uc.title}
              </h4>
              <p className="text-sm text-surface-500 dark:text-surface-400 leading-relaxed">
                {uc.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-surface-900 dark:text-surface-100 mb-4">
          Preguntas frecuentes
        </h3>
        <div className="space-y-4 max-w-3xl">
          {faqs.map((f, i) => (
            <div key={i} className="card p-4">
              <h4 className="font-semibold text-sm text-surface-900 dark:text-surface-100 mb-1.5">
                {f.question}
              </h4>
              <p className="text-sm text-surface-500 dark:text-surface-400 leading-relaxed">
                {f.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
