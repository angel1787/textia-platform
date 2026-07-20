import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Política de Cookies",
  description: "Información sobre las cookies utilizadas en TextIA y cómo gestionarlas.",
  robots: { index: true, follow: true },
};

export default function CookiesPage() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-14">
      <h1 className="font-display text-3xl font-black text-surface-900 dark:text-white mb-2">Política de Cookies</h1>
      <p className="text-sm text-surface-400 mb-10">Última actualización: 1 de julio de 2025</p>

      <div className="space-y-8 text-surface-700 dark:text-surface-300 leading-relaxed">

        <section>
          <h2 className="font-bold text-lg text-surface-900 dark:text-white mb-3">¿Qué son las cookies?</h2>
          <p>Las cookies son pequeños archivos de texto que los sitios web almacenan en tu dispositivo. Permiten que el sitio recuerde tus preferencias y mejore tu experiencia de navegación.</p>
        </section>

        <section>
          <h2 className="font-bold text-lg text-surface-900 dark:text-white mb-3">Cookies que utilizamos</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-surface-200 dark:border-surface-700 rounded-xl overflow-hidden">
              <thead className="bg-surface-100 dark:bg-surface-800">
                <tr>
                  {["Nombre", "Tipo", "Duración", "Finalidad"].map(h => (
                    <th key={h} className="text-left p-3 font-semibold text-surface-800 dark:text-white">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-200 dark:divide-surface-700">
                {[
                  ["textia_pro", "Técnica (necesaria)", "32 días", "Mantiene la sesión activa para usuarios con suscripción Pro. Contiene un token firmado que verifica el acceso sin contraseña."],
                  ["theme", "Preferencia", "1 año", "Guarda tu preferencia de tema (claro/oscuro) para mantenerla entre visitas."],
                  ["_ga, _gid", "Analítica (Google)", "2 años / 24h", "Google Analytics. Recoge información anónima sobre cómo los usuarios interactúan con el sitio (páginas vistas, tiempo de sesión). No identifica personalmente al usuario."],
                  ["__gads, __gpi", "Publicidad (Google)", "13 meses", "Google AdSense. Usadas para mostrar anuncios relevantes a usuarios del plan gratuito. No se aplican a usuarios Pro."],
                  ["IDE, DSID", "Publicidad (Google)", "13 meses", "Google DoubleClick. Registro de anuncios que el usuario ha visto, para evitar repetición excesiva."],
                ].map(([nombre, tipo, duracion, finalidad]) => (
                  <tr key={nombre} className="bg-white dark:bg-surface-900">
                    <td className="p-3 font-mono text-xs text-brand-700 dark:text-brand-400">{nombre}</td>
                    <td className="p-3 text-xs">{tipo}</td>
                    <td className="p-3 text-xs whitespace-nowrap">{duracion}</td>
                    <td className="p-3 text-xs text-surface-500 dark:text-surface-400">{finalidad}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2 className="font-bold text-lg text-surface-900 dark:text-white mb-3">Cookies de terceros — Google AdSense</h2>
          <p className="mb-2">Este sitio utiliza Google AdSense para mostrar anuncios a los usuarios del plan gratuito. Google puede utilizar cookies de publicidad para mostrar anuncios basados en tus visitas anteriores a este y otros sitios web.</p>
          <p>Puedes inhabilitar la publicidad personalizada de Google en: <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">adssettings.google.com</a></p>
          <p className="mt-2 text-sm bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-xl p-3">
            <strong>Usuarios Pro:</strong> Las cookies de publicidad de Google no se activan en las sesiones de usuarios con suscripción activa.
          </p>
        </section>

        <section>
          <h2 className="font-bold text-lg text-surface-900 dark:text-white mb-3">Cómo gestionar las cookies</h2>
          <p className="mb-3">Puedes configurar tu navegador para que rechace o elimine las cookies. Ten en cuenta que deshabilitar ciertas cookies puede afectar al funcionamiento del sitio (por ejemplo, no podrías mantener tu sesión Pro activa).</p>
          <ul className="space-y-2 pl-4 list-disc">
            <li><a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">Google Chrome</a></li>
            <li><a href="https://support.mozilla.org/es/kb/habilitar-y-deshabilitar-cookies-sitios-web" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">Mozilla Firefox</a></li>
            <li><a href="https://support.apple.com/es-es/guide/safari/sfri11471/mac" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">Safari</a></li>
            <li><a href="https://support.microsoft.com/es-es/microsoft-edge/eliminar-las-cookies-en-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">Microsoft Edge</a></li>
          </ul>
          <p className="mt-3">También puedes gestionar las cookies publicitarias de terceros a través de <a href="http://www.youronlinechoices.com/es/" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">Your Online Choices</a>.</p>
        </section>

        <section>
          <h2 className="font-bold text-lg text-surface-900 dark:text-white mb-3">Contacto</h2>
          <p>Para cualquier consulta sobre el uso de cookies: <a href="mailto:supporteamtextia@gmail.com" className="text-brand-600 hover:underline">supporteamtextia@gmail.com</a></p>
        </section>

      </div>
    </main>
  );
}
