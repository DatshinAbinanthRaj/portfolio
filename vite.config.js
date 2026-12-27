import { defineConfig } from "vite";
export default defineConfig({
  build: { outDir: "dist", rollupOptions: { input: { main: "index.html", notFound: "404.html", certifications: "certifications.html", credits: "credits.html" } }, chunkSizeWarningLimit: 900 },
});
