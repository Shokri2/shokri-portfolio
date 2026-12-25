import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Puts the CSS inside index.html, so the page can never show up without its styles.
function inlineCss() {
  return {
    name: "inline-css",
    apply: "build",
    enforce: "post",
    generateBundle(_, bundle) {
      const page = bundle["index.html"];

      page.source = page.source.replace(
        /<link rel="stylesheet"[^>]*href="\/([^"]+)"[^>]*>/g,
        (tag, file) => {
          const css = bundle[file].source;
          delete bundle[file];
          return `<style>${css}</style>`;
        },
      );
    },
  };
}

export default defineConfig({ plugins: [react(), tailwindcss(), inlineCss()] });
