import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// Endereço do site: único lugar a mudar. O GitHub Pages sobrescreve pelas variáveis do workflow.
const SITE = process.env.SITE_URL ?? "https://portal.alphavend.com.br";
const BASE = process.env.BASE_PATH ?? "/";

export default defineConfig({
  site: SITE,
  base: BASE,
  output: "static",
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
});
