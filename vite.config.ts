import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  ssr: {
    noExternal: ["react-router-dom"],
  },
  build: {
    rollupOptions: isSsrBuild
      ? undefined
      : {
          output: {
            manualChunks(id) {
              const norm = id.replace(/\\/g, "/");
              if (norm.includes("/node_modules/")) {
                if (norm.includes("/framer-motion/")) return "vendor-motion";
                if (norm.includes("/cobe/")) return "vendor-globe";
                if (
                  norm.includes("/react-router/") ||
                  norm.includes("/react-router-dom/") ||
                  norm.includes("/@remix-run/")
                ) {
                  return "vendor-router";
                }
                if (norm.includes("/lucide-react/")) return "vendor-icons";
                if (norm.includes("/qrcode/")) return "vendor-qrcode";
                if (
                  norm.includes("/react/") ||
                  norm.includes("/react-dom/") ||
                  norm.includes("/scheduler/")
                ) {
                  return "vendor-react";
                }
                return undefined;
              }
              if (
                norm.endsWith("/src/data/editorialData.ts") ||
                norm.endsWith("/src/data/seoMetadata.ts")
              ) {
                return "editorial-data";
              }
              if (
                norm.endsWith("/src/components/ui/team-lanyard-rail.tsx") ||
                norm.endsWith("/src/components/ui/pushpin-tear-footer.tsx") ||
                norm.endsWith("/src/components/ui/testimonial-globe.tsx") ||
                norm.endsWith("/src/components/ui/photo-deck.tsx")
              ) {
                return "ui-interactive";
              }
              return undefined;
            },
          },
        },
  },
  server: {
    host: "127.0.0.1",
    port: 3000,
    strictPort: true,
  },
}));
