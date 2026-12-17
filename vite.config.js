import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { alias: { "@": path.resolve(import.meta.dirname, "Frontend", "src") } },
  root: path.resolve(import.meta.dirname, "Frontend"),
  build: { outDir: path.resolve(import.meta.dirname, "dist/public"), emptyOutDir: true },
  server: { host: true, port: 3000, strictPort: false, allowedHosts: true, proxy: { "/api": "http://localhost:4000" } },
});
