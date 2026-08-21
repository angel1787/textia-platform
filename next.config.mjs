/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [],
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    const securityHeaders = [
      { key: "X-Frame-Options", value: "DENY" },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      {
        key: "Strict-Transport-Security",
        value: "max-age=63072000; includeSubDomains; preload",
      },
      {
        key: "Permissions-Policy",
        value:
          "camera=(), microphone=(), geolocation=(), interest-cohort=()",
      },
      {
        // CSP compatible con Google AdSense, Google Analytics/Vercel
        // Analytics, Stripe y fuentes de Google. Ajusta si añades otros
        // proveedores (ej. otro widget de pago o script externo).
        key: "Content-Security-Policy",
        value: [
          "default-src 'self'",
          "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://pagead2.googlesyndication.com https://*.googlesyndication.com https://*.google.com https://*.doubleclick.net https://js.stripe.com https://va.vercel-scripts.com https://*.effectivecpmnetwork.com https://*.adsterra.com https://3nbf4.com https://*.3nbf4.com https://nap5k.com https://*.nap5k.com",
          "worker-src 'self' https://3nbf4.com https://*.3nbf4.com",
          "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
          "img-src 'self' data: https: blob:",
          "font-src 'self' https://fonts.gstatic.com",
          "frame-src 'self' https://*.google.com https://*.doubleclick.net https://js.stripe.com https://*.effectivecpmnetwork.com https://*.adsterra.com",
          "connect-src 'self' https://*.google.com https://*.doubleclick.net https://vitals.vercel-insights.com https://api.stripe.com https://*.effectivecpmnetwork.com https://*.adsterra.com https://3nbf4.com https://*.3nbf4.com https://nap5k.com https://*.nap5k.com",
          "object-src 'none'",
          "base-uri 'self'",
        ].join("; "),
      },
    ];

    return [
      {
        // Todas las rutas: seguridad
        source: "/(.*)",
        headers: securityHeaders,
      },
      {
        // Estáticos de Next: caché larga e inmutable (mejora Core Web Vitals,
        // que AdSense/Search también valoran como señal de calidad de sitio)
        source: "/_next/static/(.*)",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        // Imágenes y favicon en /public
        source: "/:path*.(svg|jpg|jpeg|png|webp|avif|ico)",
        headers: [
          { key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" },
        ],
      },
      {
        // Rutas de blog: revalidación cada hora vía CDN, sirve stale mientras revalida
        source: "/blog/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400" },
        ],
      },
      {
        // Las rutas de API nunca deben cachearse (datos dinámicos/autenticados)
        source: "/api/:path*",
        headers: [
          { key: "Cache-Control", value: "no-store, must-revalidate" },
        ],
      },
    ];
  },
};

export default nextConfig;
