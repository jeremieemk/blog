// @ts-check
import { defineConfig } from "astro/config";

// https://astro.build
export default defineConfig({
  site: "https://jeremai.com",
  markdown: {
    shikiConfig: {
      theme: "one-dark-pro",
    },
  },
});
