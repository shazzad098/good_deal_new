import path from "node:path";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";
import { constructionService, solutionCategories } from "./src/data/solutionCategories";
import { sitePages } from "./src/data/sitePages";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

function staticPages(): Plugin {
  const pages = [
    ...Object.values(sitePages),
    { path: constructionService.path, title: constructionService.title },
    ...solutionCategories.flatMap(({ service, products }) => [
      { path: service.path, title: service.title },
      ...products.map((product) => ({ path: `${service.path}/${product.id}`, title: product.title })),
    ]),
  ];

  return {
    name: "good-deal-static-pages",
    apply: "build",
    enforce: "post",
    generateBundle: {
      order: "post",
      handler(_options, bundle) {
        const entry = bundle["index.html"];
        if (entry?.type !== "asset" || typeof entry.source !== "string") {
          this.error("The shared HTML entry is missing from the build.");
        }
        const template = entry.source;

        // All documents reference the same compiled script and stylesheet.
        const emitPage = (fileName: string, title: string) => {
          const safeTitle = title.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
          this.emitFile({
            type: "asset",
            fileName,
            source: template.replace(/<title>.*?<\/title>/, () => `<title>${safeTitle} | Good Deal</title>`),
          });
        };

        pages.filter(({ path }) => path !== "/").forEach(({ path, title }) => {
          emitPage(`${path.slice(1)}/index.html`, title);
        });
        emitPage("404.html", "Page not found");
      },
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), staticPages()],
  resolve: { alias: { "@": path.resolve(projectRoot, "src") } },
});
