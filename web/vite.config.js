import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  // BASE: "/" for root/custom domain, "/<repo>/" for a GitHub Pages project site (set by CI).
  base: process.env.BASE || "/",
  plugins: [react()],
  server: { port: 4173, host: true },
  preview: { port: 4173, host: true },
});
