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
            manualChunks: {
              "vendor-motion": ["framer-motion"],
              "vendor-globe": ["cobe"],
              "vendor-router": ["react-router-dom"],
              "vendor-icons": ["lucide-react"],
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
