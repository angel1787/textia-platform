import Link from "next/link";
import { Home, Search } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="text-8xl font-display font-black text-surface-200 dark:text-surface-800 mb-4">404</div>
        <h1 className="font-display text-2xl font-black text-surface-900 dark:text-white mb-3">
          Página no encontrada
        </h1>
        <p className="text-surface-500 dark:text-surface-400 mb-8">
          La página que buscas no existe o ha sido movida. Prueba a buscar la herramienta que necesitas.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/" className="btn-primary">
            <Home size={16} />
            Ir al inicio
          </Link>
          <Link href="/herramientas/escritura" className="btn-secondary">
            <Search size={16} />
            Ver herramientas
          </Link>
        </div>
      </div>
    </main>
  );
}
