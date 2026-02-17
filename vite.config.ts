import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { TanStackRouterVite } from "@tanstack/router-plugin/vite";

import path from "path";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    TanStackRouterVite({ target: "react", autoCodeSplitting: true }),
    react(),
  ],
  base: './',
  resolve: { alias: { "@": path.resolve(__dirname, "./src") } },
  server: {
    allowedHosts: true
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  }
});
