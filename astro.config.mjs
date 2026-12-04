import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://alana-art-your-way.pages.dev",

  output: "static",

  trailingSlash: "always",

  build: {
    format: "directory"
  },

  i18n: {
    defaultLocale: "fr",
    locales: ["fr", "en"],
    routing: {
      prefixDefaultLocale: false
    }
  }
});
