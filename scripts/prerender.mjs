import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const rootDir = process.cwd();
const distDir = path.join(rootDir, "dist");
const ssrDir = path.join(rootDir, "dist-ssr");
const templatePath = path.join(distDir, "index.html");
const ssrEntryPath = path.join(ssrDir, "entry-prerender.js");

if (!fs.existsSync(templatePath)) {
  throw new Error(`No se encontró ${templatePath}. Ejecuta vite build primero.`);
}
if (!fs.existsSync(ssrEntryPath)) {
  throw new Error(`No se encontró ${ssrEntryPath}. Ejecuta vite build --ssr primero.`);
}

const template = fs.readFileSync(templatePath, "utf8");
const { render, PRERENDER_ROUTES } = await import(pathToFileURL(ssrEntryPath).href);

const seoBlockPattern = /<!--seo-head-start-->[\s\S]*?<!--seo-head-end-->/;
if (!seoBlockPattern.test(template)) {
  throw new Error("Faltan marcadores <!--seo-head-start--> / <!--seo-head-end--> en dist/index.html.");
}
if (!template.includes("<!--ssr-outlet-->")) {
  throw new Error("Falta marcador <!--ssr-outlet--> en dist/index.html.");
}

let written = 0;
for (const route of PRERENDER_ROUTES) {
  const { html, headHtml } = render(route);

  const pageHtml = template
    .replace(seoBlockPattern, () => `<!--seo-head-start-->\n    ${headHtml}\n    <!--seo-head-end-->`)
    .replace("<!--ssr-outlet-->", () => html);

  const targetFile =
    route === "/"
      ? path.join(distDir, "index.html")
      : path.join(distDir, route.replace(/^\//, ""), "index.html");

  fs.mkdirSync(path.dirname(targetFile), { recursive: true });
  fs.writeFileSync(targetFile, pageHtml, "utf8");
  written += 1;
}

fs.rmSync(ssrDir, { recursive: true, force: true });
console.log(`✓ Prerenderizados ${written} HTML estáticos en dist/`);
