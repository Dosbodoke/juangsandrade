// @ts-check
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // TODO: set to your production domain once deployed
  site: "https://juangsandrade.dev",
  integrations: [mdx(), sitemap()],
  vite: { plugins: [tailwindcss()] },
});
