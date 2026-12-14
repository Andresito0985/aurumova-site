import type { NextConfig } from "next";

const projectRoot = process.cwd();

const scriptSources = [
  "'self'",
  "'unsafe-inline'",
  ...(process.env.NODE_ENV === "development" ? ["'unsafe-eval'"] : []),
  "https://www.googletagmanager.com",
  "https://www.google-analytics.com",
  "https://connect.facebook.net",
].join(" ");

const cspDirectives = [
  "default-src 'self'",
  `script-src ${scriptSources}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  "connect-src 'self' https://www.google-analytics.com https://analytics.google.com https://region1.google-analytics.com https://www.facebook.com https://connect.facebook.net https://*.vercel-insights.com https://vitals.vercel-insights.com",
  "frame-src 'self' https://www.google.com https://maps.google.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self' https://wa.me https://api.whatsapp.com",
  "frame-ancestors 'none'",
];

if (process.env.NODE_ENV === "production") {
  cspDirectives.push("upgrade-insecure-requests");
}

const securityHeaders = [
  {
    key: "Content-Security-Policy",
    value: cspDirectives.join("; "),
  },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-DNS-Prefetch-Control", value: "off" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

if (process.env.VERCEL_ENV !== "production") {
  securityHeaders.push({
    key: "X-Robots-Tag",
    value: "noindex, nofollow, noarchive",
  });
}

const nextConfig: NextConfig = {
  outputFileTracingRoot: projectRoot,
  turbopack: {
    root: projectRoot,
  },
  async redirects() {
    return [
      { source: "/faciales-hydrafacial", destination: "/estetica-faciales", permanent: true },
      { source: "/skin-glow", destination: "/estetica-faciales", permanent: true },
      { source: "/brows-cejas", destination: "/estetica-faciales", permanent: true },
      { source: "/enfoque-clinico", destination: "/nuestro-enfoque", permanent: true },
      { source: "/sobre-nosotros", destination: "/equipo", permanent: true },
      { source: "/contacto", destination: "/agendar-evaluacion", permanent: true },
      { source: "/quiz-metabolico", destination: "/programa-metabolico", permanent: true },
      { source: "/perfil-metabolico", destination: "/programa-metabolico", permanent: true },
      { source: "/analisis-laboratorios", destination: "/programa-metabolico", permanent: true },
      { source: "/calculadoras/:path*", destination: "/programa-metabolico", permanent: true },
      { source: "/sueroterapia", destination: "/#servicios", permanent: true },
      { source: "/inyectables-metabolicos", destination: "/#servicios", permanent: true },
      { source: "/wellness-mujer", destination: "/#servicios", permanent: true },
      { source: "/wellness-hombre", destination: "/#servicios", permanent: true },
      { source: "/hair-support", destination: "/#servicios", permanent: true },
      { source: "/nutricion", destination: "/programa-metabolico", permanent: true },
      { source: "/suplementacion", destination: "/#servicios", permanent: true },
      { source: "/coaching-seguimiento", destination: "/programa-metabolico", permanent: true },
      { source: "/evaluacion-metabolica-avanzada", destination: "/programa-metabolico", permanent: true },
      { source: "/resultados", destination: "/nuestro-enfoque", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
