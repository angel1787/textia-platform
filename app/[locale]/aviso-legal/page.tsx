import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Aviso Legal",
  description: "Aviso legal e información sobre el titular de TextIA.",
  robots: { index: true, follow: true },
};

export default function AvisoLegalPage() {
  const fecha = "1 de julio de 2025";
  return (
    <main className="max-w-3xl mx-auto px-4 py-14">
      <h1 className="font-display text-3xl font-black text-surface-900 dark:text-white mb-2">Aviso Legal</h1>
      <p className="text-sm text-surface-400 mb-10">Última actualización: {fecha}</p>

      <div className="prose-legal space-y-8 text-surface-700 dark:text-surface-300 leading-relaxed">

        <section>
          <h2 className="font-bold text-lg text-surface-900 dark:text-white mb-3">1. Datos identificativos del titular</h2>
          <p>En cumplimiento del artículo 10 de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y del Comercio Electrónico (LSSICE), se informa de los datos del titular de este sitio web:</p>
          <ul className="mt-3 space-y-1 pl-4 list-disc">
            <li><strong>Titular:</strong> Ángel del Pozo</li>
            <li><strong>Domicilio:</strong> Cuenca, España</li>
            <li><strong>Correo electrónico:</strong> supporteamtextia@gmail.com</li>
            <li><strong>Sitio web:</strong> https://textia.online</li>
          </ul>
        </section>

        <section>
          <h2 className="font-bold text-lg text-surface-900 dark:text-white mb-3">2. Objeto y ámbito de aplicación</h2>
          <p>El presente Aviso Legal regula el acceso y uso del sitio web <strong>textia.online</strong> (en adelante, "el Sitio"), cuyo titular es Ángel del Pozo. El acceso al Sitio implica la aceptación plena y sin reservas de todas las disposiciones incluidas en este Aviso Legal, la Política de Privacidad y la Política de Cookies.</p>
        </section>

        <section>
          <h2 className="font-bold text-lg text-surface-900 dark:text-white mb-3">3. Propiedad intelectual e industrial</h2>
          <p>Todos los contenidos del Sitio, incluyendo textos, imágenes, logotipos, iconos, código fuente, diseño gráfico y cualquier otro elemento, son propiedad de Ángel del Pozo o de terceros que han autorizado su uso, y están protegidos por la legislación española e internacional sobre propiedad intelectual e industrial.</p>
          <p className="mt-2">Queda expresamente prohibida la reproducción, distribución, comunicación pública o transformación de dichos contenidos sin la autorización expresa y por escrito del titular, salvo que la ley permita lo contrario.</p>
        </section>

        <section>
          <h2 className="font-bold text-lg text-surface-900 dark:text-white mb-3">4. Uso del sitio web</h2>
          <p>El usuario se compromete a utilizar el Sitio de conformidad con la ley, la moral, el orden público y el presente Aviso Legal. Queda prohibido el uso del Sitio con fines ilícitos, lesivos de derechos de terceros, o que puedan perjudicar, inutilizar o deteriorar el Sitio o sus servicios.</p>
        </section>

        <section>
          <h2 className="font-bold text-lg text-surface-900 dark:text-white mb-3">5. Exclusión de responsabilidad</h2>
          <p>El titular no garantiza la disponibilidad continua del Sitio ni la ausencia de errores en sus contenidos. Los resultados generados por las herramientas de inteligencia artificial tienen carácter orientativo y no constituyen asesoramiento profesional de ningún tipo (jurídico, médico, financiero, etc.). El usuario es el único responsable del uso que haga de dichos resultados.</p>
        </section>

        <section>
          <h2 className="font-bold text-lg text-surface-900 dark:text-white mb-3">6. Publicidad de terceros</h2>
          <p>Este Sitio puede mostrar anuncios gestionados por Google AdSense. Google, como proveedor externo, utiliza cookies para mostrar anuncios basados en las visitas anteriores del usuario. El usuario puede inhabilitar el uso de cookies de Google accediendo a <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">www.google.com/settings/ads</a>. Los usuarios suscritos a un plan de pago no verán publicidad en el Sitio.</p>
        </section>

        <section>
          <h2 className="font-bold text-lg text-surface-900 dark:text-white mb-3">7. Legislación aplicable y jurisdicción</h2>
          <p>El presente Aviso Legal se rige por la legislación española. Para la resolución de cualquier controversia derivada del acceso o uso del Sitio, el titular y el usuario se someten a los Juzgados y Tribunales de Cuenca, con renuncia expresa a cualquier otro fuero que pudiera corresponderles.</p>
        </section>

        <section>
          <h2 className="font-bold text-lg text-surface-900 dark:text-white mb-3">8. Contacto</h2>
          <p>Para cualquier consulta relacionada con este Aviso Legal, puede contactar a través de: <a href="mailto:supporteamtextia@gmail.com" className="text-brand-600 hover:underline">supporteamtextia@gmail.com</a></p>
        </section>

      </div>
    </main>
  );
}
