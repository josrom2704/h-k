import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // En local, OneDrive a veces bloquea archivos de .next. Si pasa, compila con
  // NEXT_DIST_DIR=.next-local npm run build  (en Vercel no se usa y queda en .next).
  distDir: process.env.NEXT_DIST_DIR || ".next",
  images: {
    // TODO: cuando reemplaces las fotos de Unsplash por las tuyas (en /public), puedes quitar esto.
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
};

export default nextConfig;
