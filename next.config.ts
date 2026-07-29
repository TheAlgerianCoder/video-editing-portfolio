import type { NextConfig } from "next";
const nextConfig = {
  output: 'export', // Active l'exportation statique
  images: {
    unoptimized: true, // Nécessaire car GitHub ne supporte pas le moteur d'image de Next.js
  },
};

export default nextConfig;