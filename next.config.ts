import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

// CSP estricta con allowlist de terceros: Meta Pixel/CAPI, GA/GTM, Google Ads,
// Google Maps, CallRail y Vercel Analytics. Si agregas un script/fetch de
// tercero nuevo, extiende la directiva correspondiente o se bloqueará en prod.
// GA4 envía los hits a analytics.google.com (y regiones *.analytics.google.com);
// sin ellos en connect-src los page_view se pierden en silencio.
// React necesita eval() SOLO en desarrollo (nunca en producción).
const isDev = process.env.NODE_ENV === "development";
const scriptEval = isDev ? " 'unsafe-eval'" : "";
// El WebSocket de HMR (recarga en caliente) de Next solo existe en desarrollo.
const connectDev = isDev
  ? " ws://localhost:* ws://127.0.0.1:* http://localhost:* http://127.0.0.1:*"
  : "";

const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${scriptEval} https://connect.facebook.net https://www.googletagmanager.com https://www.google-analytics.com https://www.googleadservices.com https://www.google.com https://*.doubleclick.net https://pagead2.googlesyndication.com https://js.callrail.com https://cdn.callrail.com https://va.vercel-scripts.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  `connect-src 'self'${connectDev} https://graph.facebook.com https://connect.facebook.net https://www.google-analytics.com https://*.google-analytics.com https://analytics.google.com https://*.analytics.google.com https://www.googletagmanager.com https://www.google.com https://www.googleadservices.com https://*.doubleclick.net https://pagead2.googlesyndication.com https://places.googleapis.com https://maps.googleapis.com https://js.callrail.com https://api.callrail.com https://vitals.vercel-insights.com https://va.vercel-scripts.com`,
  "frame-src 'self' https://www.google.com https://maps.google.com https://*.doubleclick.net https://www.facebook.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "lh3.googleusercontent.com" },
      { protocol: "https", hostname: "*.googleusercontent.com" },
      { protocol: "https", hostname: "places.googleapis.com" },
      { protocol: "https", hostname: "maps.googleapis.com" },
    ],
  },
  // 301 desde URLs del catálogo anterior (jun 2026) y de la landing retirada.
  // Search Console aún les manda impresiones; así conservan la autoridad.
  async redirects() {
    const legacyServices: Record<string, string> = {
      laboratorio: "/services/examenes-sangre",
      "examenes-generales": "/services/examenes-sangre",
      "medicina-familiar": "/services/condiciones-cronicas",
      "dolores-musculares": "/services",
      urologia: "/services/salud-hombre",
      "planificacion-familiar": "/services/anticonceptivos",
      "infecciones-vaginales": "/services/ginecologia",
      "vacunas-anticonceptivas": "/services/anticonceptivos",
      "diagnostico-its": "/services/enfermedades-transmision-sexual",
      "examen-hombres": "/services/salud-hombre",
      "perfil-hormonal-hombres": "/services/salud-hombre",
    };
    const serviceRedirects = Object.entries(legacyServices).flatMap(
      ([from, to]) => [
        { source: `/services/${from}`, destination: to, permanent: true },
        { source: `/en/services/${from}`, destination: `/en${to}`, permanent: true },
      ],
    );
    return [
      // La copia de producción en vercel.app respondía 200 y Google la usaba para
      // descubrir URLs (2026-12-16): 308 al dominio. Solo este host exacto (las
      // vistas previas de Vercel siguen funcionando).
      {
        source: "/:path*",
        has: [{ type: "host" as const, value: "clinica-hispana-mangum.vercel.app" }],
        destination: "https://www.clinicahispanamangum.com/:path*",
        permanent: true,
      },
      ...serviceRedirects,
      { source: "/landing/:path*", destination: "/", permanent: true },
      { source: "/en/landing/:path*", destination: "/en", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

export default withNextIntl(nextConfig);
