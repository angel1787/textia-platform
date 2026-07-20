import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contacto — TextIA",
  description: "Ponte en contacto con el equipo de TextIA para soporte, sugerencias o consultas.",
};

export default function ContactoPage() {
  return (
    <main className="py-16 px-4">
      <div className="max-w-xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="font-display text-4xl font-black text-surface-900 dark:text-white mb-3">Contacto</h1>
          <p className="text-surface-500 dark:text-surface-400">
            ¿Tienes alguna pregunta, sugerencia o problema? Escríbenos y te respondemos en menos de 24 horas.
          </p>
        </div>

        <div className="card p-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-surface-600 dark:text-surface-400 mb-1">Nombre</label>
            <input className="input-base" placeholder="Tu nombre" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-surface-600 dark:text-surface-400 mb-1">Email</label>
            <input className="input-base" type="email" placeholder="tu@email.com" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-surface-600 dark:text-surface-400 mb-1">Asunto</label>
            <select className="input-base">
              <option>Soporte técnico</option>
              <option>Pregunta sobre planes</option>
              <option>Sugerencia de herramienta</option>
              <option>Problema con el pago</option>
              <option>Otro</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-surface-600 dark:text-surface-400 mb-1">Mensaje</label>
            <textarea className="textarea-base min-h-[120px]" placeholder="Describe tu consulta con el mayor detalle posible…" />
          </div>
          <button className="btn-primary w-full justify-center py-3">
            Enviar mensaje
          </button>
          <p className="text-xs text-surface-400 text-center">
            También puedes escribirnos directamente a <strong>hola@textia.online</strong>
          </p>
        </div>
      </div>
    </main>
  );
}
