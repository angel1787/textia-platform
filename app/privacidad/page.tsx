import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Política de Privacidad",
  description: "Cómo TextIA recopila, usa y protege tus datos personales conforme al RGPD.",
  robots: { index: true, follow: true },
};

export default function PrivacidadPage() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-14">
      <h1 className="font-display text-3xl font-black text-surface-900 dark:text-white mb-2">Política de Privacidad</h1>
      <p className="text-sm text-surface-400 mb-10">Última actualización: 1 de julio de 2025</p>

      <div className="space-y-8 text-surface-700 dark:text-surface-300 leading-relaxed">

        <section>
          <h2 className="font-bold text-lg text-surface-900 dark:text-white mb-3">1. Responsable del tratamiento</h2>
          <ul className="space-y-1 pl-4 list-disc">
            <li><strong>Responsable:</strong> Ángel del Pozo</li>
            <li><strong>Domicilio:</strong> Cuenca, España</li>
            <li><strong>Correo electrónico:</strong> supporteamtextia@gmail.com</li>
            <li><strong>Sitio web:</strong> https://textia.online</li>
          </ul>
        </section>

        <section>
          <h2 className="font-bold text-lg text-surface-900 dark:text-white mb-3">2. Datos que recopilamos</h2>
          <p className="mb-2"><strong>Usuarios gratuitos (sin registro):</strong> No recopilamos datos personales identificativos. Únicamente procesamos la dirección IP de forma temporal para aplicar los límites de uso diario, sin almacenamiento permanente.</p>
          <p className="mb-2"><strong>Usuarios de pago (suscripción):</strong> Cuando realizas una suscripción, Stripe procesa tu nombre, correo electrónico y datos de pago. Nosotros únicamente almacenamos tu dirección de correo electrónico y el plan contratado, necesarios para gestionar tu acceso.</p>
          <p><strong>Datos de uso:</strong> Podemos recopilar datos de navegación anónimos (páginas visitadas, tiempo de sesión) a través de herramientas de analítica, sin identificación personal.</p>
        </section>

        <section>
          <h2 className="font-bold text-lg text-surface-900 dark:text-white mb-3">3. Finalidad y base jurídica del tratamiento</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-surface-200 dark:border-surface-700 rounded-xl overflow-hidden">
              <thead className="bg-surface-100 dark:bg-surface-800">
                <tr>
                  <th className="text-left p-3 font-semibold text-surface-800 dark:text-white">Finalidad</th>
                  <th className="text-left p-3 font-semibold text-surface-800 dark:text-white">Base jurídica</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-200 dark:divide-surface-700">
                {[
                  ["Prestación del servicio de herramientas IA", "Ejecución del contrato (Art. 6.1.b RGPD)"],
                  ["Gestión de suscripciones y pagos", "Ejecución del contrato (Art. 6.1.b RGPD)"],
                  ["Limitación de uso gratuito (rate limiting)", "Interés legítimo (Art. 6.1.f RGPD)"],
                  ["Mostrar publicidad personalizada (Google AdSense)", "Consentimiento (Art. 6.1.a RGPD)"],
                  ["Cumplimiento de obligaciones legales", "Obligación legal (Art. 6.1.c RGPD)"],
                ].map(([fin, base]) => (
                  <tr key={fin} className="bg-white dark:bg-surface-900">
                    <td className="p-3">{fin}</td>
                    <td className="p-3 text-surface-500 dark:text-surface-400">{base}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2 className="font-bold text-lg text-surface-900 dark:text-white mb-3">4. Proveedores de servicios (encargados del tratamiento)</h2>
          <p className="mb-2">Para prestar el servicio trabajamos con los siguientes terceros, con quienes mantenemos los acuerdos de protección de datos exigidos por el RGPD:</p>
          <ul className="space-y-2 pl-4 list-disc">
            <li><strong>Vercel Inc.</strong> (EE.UU.) — Alojamiento web. <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">Política de privacidad</a></li>
            <li><strong>Stripe Inc.</strong> (EE.UU.) — Procesamiento de pagos. <a href="https://stripe.com/es/privacy" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">Política de privacidad</a></li>
            <li><strong>Google LLC</strong> (EE.UU.) — Inteligencia artificial (Gemini API) y publicidad (AdSense). <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">Política de privacidad</a></li>
            <li><strong>Neon / Vercel Postgres</strong> — Base de datos en la nube, alojada en servidores de la UE.</li>
          </ul>
          <p className="mt-2 text-sm text-surface-500">Las transferencias internacionales a EE.UU. se realizan bajo el marco EU-US Data Privacy Framework o mediante Cláusulas Contractuales Tipo aprobadas por la Comisión Europea.</p>
        </section>

        <section>
          <h2 className="font-bold text-lg text-surface-900 dark:text-white mb-3">5. Plazo de conservación</h2>
          <ul className="space-y-1 pl-4 list-disc">
            <li>Datos de usuarios gratuitos (IP temporal): máximo 24 horas, sin almacenamiento permanente.</li>
            <li>Datos de usuarios de pago: durante la vigencia de la suscripción y hasta 5 años después por obligaciones fiscales y contractuales.</li>
            <li>Datos de analítica anónima: máximo 26 meses.</li>
          </ul>
        </section>

        <section>
          <h2 className="font-bold text-lg text-surface-900 dark:text-white mb-3">6. Publicidad — Google AdSense</h2>
          <p className="mb-2">Este sitio web utiliza Google AdSense para mostrar anuncios a los usuarios del plan gratuito. Google AdSense puede utilizar cookies y tecnologías similares para mostrar anuncios personalizados basados en tus intereses.</p>
          <p className="mb-2">Puedes controlar la personalización de anuncios visitando <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">adssettings.google.com</a> o a través del panel de cookies de este sitio.</p>
          <p className="text-sm bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-xl p-3">
            <strong>Usuarios Pro:</strong> Si tienes una suscripción activa, no se muestran anuncios en ninguna página del sitio.
          </p>
        </section>

        <section>
          <h2 className="font-bold text-lg text-surface-900 dark:text-white mb-3">7. Tus derechos</h2>
          <p className="mb-2">Conforme al RGPD (Reglamento UE 2016/679) y la LOPDGDD, puedes ejercer los siguientes derechos:</p>
          <ul className="space-y-1 pl-4 list-disc">
            <li><strong>Acceso:</strong> conocer qué datos tenemos sobre ti.</li>
            <li><strong>Rectificación:</strong> corregir datos inexactos.</li>
            <li><strong>Supresión:</strong> solicitar la eliminación de tus datos.</li>
            <li><strong>Oposición:</strong> oponerte a ciertos tratamientos.</li>
            <li><strong>Limitación:</strong> solicitar la restricción del tratamiento.</li>
            <li><strong>Portabilidad:</strong> recibir tus datos en formato estructurado.</li>
            <li><strong>Retirar el consentimiento:</strong> en cualquier momento, sin que afecte al tratamiento previo.</li>
          </ul>
          <p className="mt-3">Para ejercer estos derechos, envía un correo a <a href="mailto:supporteamtextia@gmail.com" className="text-brand-600 hover:underline">supporteamtextia@gmail.com</a> indicando el derecho que deseas ejercer y adjuntando una copia de tu documento de identidad.</p>
          <p className="mt-2">También tienes derecho a presentar una reclamación ante la <a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">Agencia Española de Protección de Datos (AEPD)</a>.</p>
        </section>

        <section>
          <h2 className="font-bold text-lg text-surface-900 dark:text-white mb-3">8. Seguridad</h2>
          <p>Aplicamos medidas técnicas y organizativas adecuadas para proteger tus datos contra el acceso no autorizado, la pérdida o la destrucción, incluyendo cifrado HTTPS, tokens firmados con HMAC-SHA256 para sesiones, y acceso restringido a la base de datos.</p>
        </section>

        <section>
          <h2 className="font-bold text-lg text-surface-900 dark:text-white mb-3">9. Cambios en esta política</h2>
          <p>Podemos actualizar esta Política de Privacidad para reflejar cambios en el servicio o en la legislación. Te notificaremos cualquier cambio relevante publicando la nueva versión en esta página con la fecha de actualización.</p>
        </section>

        <section>
          <h2 className="font-bold text-lg text-surface-900 dark:text-white mb-3">10. Contacto</h2>
          <p>Para cualquier consulta sobre privacidad: <a href="mailto:supporteamtextia@gmail.com" className="text-brand-600 hover:underline">supporteamtextia@gmail.com</a></p>
        </section>

      </div>
    </main>
  );
}
