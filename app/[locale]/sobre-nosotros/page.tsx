import type { Metadata } from "next";
import Link from "next/link";
import { Zap, Target, Shield, Rocket } from "lucide-react";

export const metadata: Metadata = {
  title: "Sobre Nosotros — TextIA",
  description: "Conoce la misión de TextIA: democratizar las herramientas de inteligencia artificial en español.",
};

const values = [
  { icon: Zap, title: "Velocidad", desc: "Resultados en segundos, sin esperas ni procesos complicados." },
  { icon: Target, title: "Precisión", desc: "Usamos los mejores modelos de IA para garantizar calidad en cada resultado." },
  { icon: Shield, title: "Privacidad", desc: "Tu texto no se almacena. Procesamos y eliminamos cada consulta al instante." },
  { icon: Rocket, title: "Crecimiento", desc: "Lanzamos nuevas herramientas cada mes para cubrir más necesidades." },
];

export default function SobreNosotrosPage() {
  return (
    <main className="py-16 px-4">
      <div className="max-w-3xl mx-auto">

        <div className="text-center mb-14">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center mx-auto mb-5 shadow-lg shadow-brand-500/30">
            <Zap size={28} className="text-white" />
          </div>
          <h1 className="font-display text-4xl font-black text-surface-900 dark:text-white mb-4">
            Sobre TextIA
          </h1>
          <p className="text-lg text-surface-500 dark:text-surface-400 leading-relaxed">
            Somos una plataforma española que nació con un objetivo claro: hacer que las herramientas
            de inteligencia artificial sean accesibles para todos, en español, sin barreras técnicas
            y sin complicaciones.
          </p>
        </div>

        <div className="prose prose-slate dark:prose-invert max-w-none mb-14">
          <h2>Nuestra misión</h2>
          <p>
            La inteligencia artificial está transformando la forma en que trabajamos, estudiamos y
            nos comunicamos. Sin embargo, la mayoría de las herramientas de IA están pensadas para
            el mercado anglosajón y no ofrecen una experiencia real en español.
          </p>
          <p>
            En TextIA hemos construido una suite completa de herramientas que funcionan
            perfectamente en español: desde humanizar texto generado por IA hasta analizar contratos
            legales, pasando por crear currículos profesionales y convertir PDFs.
          </p>
          <h2>¿Por qué TextIA?</h2>
          <p>
            Porque creemos que no deberías tener que pagar por cinco aplicaciones diferentes para
            cubrir tus necesidades de productividad. TextIA es una plataforma única con un diseño
            coherente, una sola cuenta y un precio justo.
          </p>
        </div>

        {/* Values */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
          {values.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="card p-5">
              <div className="w-10 h-10 rounded-xl bg-brand-50 dark:bg-brand-950/40 flex items-center justify-center mb-3">
                <Icon size={20} className="text-brand-600 dark:text-brand-400" />
              </div>
              <h3 className="font-bold text-surface-900 dark:text-white mb-1">{title}</h3>
              <p className="text-sm text-surface-500 dark:text-surface-400">{desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link href="/precios" className="btn-primary text-base px-8 py-3">
            Ver planes y precios
          </Link>
        </div>
      </div>
    </main>
  );
}
