import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Términos y Condiciones",
  description: "Condiciones generales de uso y contratación del servicio TextIA.",
  robots: { index: true, follow: true },
};

export default function TerminosPage() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-14">
      <h1 className="font-display text-3xl font-black text-surface-900 dark:text-white mb-2">Términos y Condiciones</h1>
      <p className="text-sm text-surface-400 mb-10">Última actualización: 1 de julio de 2025</p>

      <div className="space-y-8 text-surface-700 dark:text-surface-300 leading-relaxed">

        <section>
          <h2 className="font-bold text-lg text-surface-900 dark:text-white mb-3">1. Objeto del contrato</h2>
          <p>Los presentes Términos y Condiciones regulan el acceso y uso del servicio TextIA (en adelante, "el Servicio"), ofrecido por Ángel del Pozo desde el sitio web textia.online. El Servicio consiste en una plataforma de herramientas de inteligencia artificial para procesamiento de texto, documentos PDF, generación de currículos y análisis de documentos legales.</p>
        </section>

        <section>
          <h2 className="font-bold text-lg text-surface-900 dark:text-white mb-3">2. Aceptación de los términos</h2>
          <p>El acceso y uso del Servicio implica la aceptación plena de estos Términos y Condiciones, la Política de Privacidad y la Política de Cookies. Si no estás de acuerdo con alguna de las condiciones, debes abstenerte de usar el Servicio.</p>
        </section>

        <section>
          <h2 className="font-bold text-lg text-surface-900 dark:text-white mb-3">3. Planes y precios</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-surface-200 dark:border-surface-700 rounded-xl overflow-hidden">
              <thead className="bg-surface-100 dark:bg-surface-800">
                <tr>
                  {["Plan", "Precio", "Características principales"].map(h => (
                    <th key={h} className="text-left p-3 font-semibold text-surface-800 dark:text-white">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-200 dark:divide-surface-700">
                {[
                  ["Gratuito", "0 €", "Acceso a todas las herramientas · 5 usos diarios · Con publicidad"],
                  ["Categoría Pro", "5,99 €/mes", "1 categoría ilimitada · Sin anuncios · Subida de PDF"],
                  ["Pro Total", "9,99 €/mes", "Todas las herramientas ilimitadas · Sin anuncios · Subida de PDF · Velocidad prioritaria"],
                  ["Pro Anual", "79,99 €/año", "Todo lo incluido en Pro Total · Equivale a 6,67 €/mes"],
                ].map(([plan, precio, caract]) => (
                  <tr key={plan} className="bg-white dark:bg-surface-900">
                    <td className="p-3 font-medium">{plan}</td>
                    <td className="p-3 font-bold text-brand-700 dark:text-brand-400">{precio}</td>
                    <td className="p-3 text-surface-500 dark:text-surface-400 text-xs">{caract}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm text-surface-500">Los precios indicados incluyen el IVA aplicable. El titular se reserva el derecho a modificar los precios con un preaviso mínimo de 30 días.</p>
        </section>

        <section>
          <h2 className="font-bold text-lg text-surface-900 dark:text-white mb-3">4. Contratación y pago</h2>
          <p className="mb-2">Los planes de pago se contratan a través del sistema de pagos Stripe. Al suscribirte aceptas los <a href="https://stripe.com/es/legal" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">Términos de Servicio de Stripe</a>. Los pagos se realizan mediante cargo recurrente automático con la periodicidad del plan elegido (mensual o anual).</p>
          <p>El acceso al plan contratado se activa inmediatamente tras la confirmación del pago.</p>
        </section>

        <section>
          <h2 className="font-bold text-lg text-surface-900 dark:text-white mb-3">5. Política de cancelación y reembolso</h2>
          <p className="mb-2"><strong>Cancelación:</strong> Puedes cancelar tu suscripción en cualquier momento. La cancelación es efectiva al final del período de facturación en curso, manteniéndose el acceso hasta esa fecha.</p>
          <p className="mb-2"><strong>Derecho de desistimiento:</strong> Conforme al artículo 103 del Real Decreto Legislativo 1/2007 (TRLGDCU), dado que el servicio es de contenido digital que se activa inmediatamente, el usuario renuncia expresamente al derecho de desistimiento de 14 días al iniciar el uso del servicio.</p>
          <p><strong>Reembolsos:</strong> No se realizan reembolsos por períodos parcialmente utilizados, salvo error técnico imputable al prestador del servicio o cuando lo exija la normativa de consumo aplicable.</p>
        </section>

        <section>
          <h2 className="font-bold text-lg text-surface-900 dark:text-white mb-3">6. Uso aceptable</h2>
          <p className="mb-2">El usuario se compromete a utilizar el Servicio únicamente para fines lícitos. Queda expresamente prohibido:</p>
          <ul className="pl-4 list-disc space-y-1">
            <li>Usar el Servicio para generar contenido ilegal, difamatorio, fraudulento o que infrinja derechos de terceros.</li>
            <li>Intentar eludir los límites de uso del plan gratuito mediante técnicas automatizadas.</li>
            <li>Revender o sublicenciar el acceso al Servicio a terceros.</li>
            <li>Realizar ingeniería inversa o intentar acceder al código fuente del Servicio.</li>
            <li>Generar spam, contenido engañoso o desinformación.</li>
          </ul>
          <p className="mt-2">El incumplimiento podrá dar lugar a la suspensión o cancelación del acceso sin reembolso.</p>
        </section>

        <section>
          <h2 className="font-bold text-lg text-surface-900 dark:text-white mb-3">7. Propiedad del contenido generado</h2>
          <p>Los textos y contenidos que introduces en el Servicio son de tu propiedad. Los resultados generados por la IA también son de tu propiedad, salvo limitaciones impuestas por los modelos de IA subyacentes. No nos atribuimos derechos sobre los contenidos que procesas.</p>
          <p className="mt-2 text-sm text-surface-500">Nota: El contenido procesado no se almacena en nuestros servidores más allá del tiempo necesario para generar la respuesta.</p>
        </section>

        <section>
          <h2 className="font-bold text-lg text-surface-900 dark:text-white mb-3">8. Limitación de responsabilidad</h2>
          <p className="mb-2">Los resultados generados por las herramientas de IA son orientativos y no constituyen asesoramiento profesional (jurídico, médico, financiero, etc.). El usuario es responsable de verificar y validar cualquier resultado antes de actuar sobre él.</p>
          <p>En ningún caso el titular será responsable de daños indirectos, lucro cesante o pérdida de datos derivados del uso del Servicio. La responsabilidad máxima del prestador se limita al importe pagado por el usuario en los 3 meses anteriores al hecho generador del daño.</p>
        </section>

        <section>
          <h2 className="font-bold text-lg text-surface-900 dark:text-white mb-3">9. Disponibilidad del servicio</h2>
          <p>Nos esforzamos por mantener el Servicio disponible las 24 horas, 7 días a la semana, pero no garantizamos disponibilidad continua. Podemos interrumpir el Servicio por mantenimiento, actualizaciones o causas de fuerza mayor, sin que ello genere derecho a compensación, salvo en casos de interrupción prolongada (más de 72 horas consecutivas) en cuyo caso se podrá prorrogar la suscripción.</p>
        </section>

        <section>
          <h2 className="font-bold text-lg text-surface-900 dark:text-white mb-3">10. Modificación de los términos</h2>
          <p>Podemos modificar estos Términos y Condiciones en cualquier momento. Los cambios se notificarán con al menos 15 días de antelación mediante correo electrónico (usuarios de pago) o aviso en el sitio web. El uso continuado del Servicio tras la fecha efectiva implica la aceptación de los nuevos términos.</p>
        </section>

        <section>
          <h2 className="font-bold text-lg text-surface-900 dark:text-white mb-3">11. Legislación y jurisdicción</h2>
          <p>Estos Términos se rigen por la ley española. Para cualquier controversia, las partes se someten a los Juzgados y Tribunales de Cuenca (España), sin perjuicio de los derechos que como consumidor te correspondan conforme a la normativa aplicable.</p>
        </section>

        <section>
          <h2 className="font-bold text-lg text-surface-900 dark:text-white mb-3">12. Contacto</h2>
          <p>Para cualquier consulta sobre estos Términos: <a href="mailto:supporteamtextia@gmail.com" className="text-brand-600 hover:underline">supporteamtextia@gmail.com</a></p>
        </section>

      </div>
    </main>
  );
}
