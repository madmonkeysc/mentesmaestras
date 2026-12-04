import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { registerHooks } from "node:module";
import { pathToFileURL } from "node:url";

const rootDir = process.cwd();
const srcDir = path.join(rootDir, "src");

registerHooks({
  resolve(specifier, context, nextResolve) {
    let targetPath = null;
    if (specifier.startsWith("@/")) {
      targetPath = path.join(srcDir, specifier.slice(2));
    } else if (
      (specifier.startsWith("./") || specifier.startsWith("../")) &&
      context.parentURL?.includes("/src/") &&
      !path.extname(specifier)
    ) {
      targetPath = path.resolve(path.dirname(new URL(context.parentURL).pathname.replace(/^\/([A-Za-z]:)/, "$1")), specifier);
    }

    if (targetPath) {
      for (const ext of ["", ".ts", ".tsx"]) {
        const candidate = targetPath + ext;
        if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
          return { url: pathToFileURL(candidate).href, shortCircuit: true };
        }
      }
    }
    return nextResolve(specifier, context);
  },
});

const {
  sanitizeLeadText,
  isAllowedCrmWebhookUrl,
  buildEditorialLeadRecord,
  LEGAL_CONSENT_VERSION,
} = await import("../src/lib/leadCapture.ts");
const { PRERENDER_ROUTES, SEO_ROUTES, normalizeSeoPath } = await import("../src/data/seoMetadata.ts");
const { waLink, validEmail, formatMXN } = await import("../src/lib/utils.ts");

test("utils: validEmail, formatMXN y waLink sin + en query string", () => {
  assert.equal(validEmail("autora@mentesmaestraseditorial.com"), true);
  assert.equal(validEmail("sin-arroba"), false);
  assert.equal(formatMXN(0), "Gratuito");
  assert.equal(formatMXN(0, true), "Por confirmar");
  assert.match(formatMXN(297), /297 MXN/);

  const link = waLink("Hola editorial");
  assert.ok(link.startsWith("https://wa.me/525642031241?text="), link);
  assert.ok(!link.includes("phone=+"), link);
});

test("leadCapture: sanitiza caracteres de control y recorta campos largos", () => {
  const dirty = "  Ana\u0000\u0007 Pérez  ";
  assert.equal(sanitizeLeadText(dirty), "Ana Pérez");
  assert.equal(sanitizeLeadText("   "), undefined);
  assert.equal(sanitizeLeadText("a".repeat(20), 10), "a".repeat(10));
});

test("leadCapture: valida esquema seguro para webhook CRM", () => {
  assert.equal(isAllowedCrmWebhookUrl("https://crm.mentesmaestraseditorial.com/api/leads"), true);
  assert.equal(isAllowedCrmWebhookUrl("http://127.0.0.1:4000/hook"), true);
  assert.equal(isAllowedCrmWebhookUrl("http://evil.example.com/hook"), false);
  assert.equal(isAllowedCrmWebhookUrl("javascript:alert(1)"), false);
  assert.equal(isAllowedCrmWebhookUrl(""), false);
});

test("leadCapture: construye registro con entidad legal, versión de consentimiento y correo normalizado", () => {
  const rec = buildEditorialLeadRecord(
    {
      source: "100-mujeres",
      fullName: "María López",
      email: "MARIA@Ejemplo.MX ",
      meta: { collection: "100 Mujeres", empty: undefined },
    },
    "/100-mujeres",
  );
  assert.equal(rec.source, "100-mujeres");
  assert.equal(rec.email, "maria@ejemplo.mx");
  assert.equal(rec.legalEntity, "Specter Technologies and Consulting S.A.S.");
  assert.equal(rec.legalConsentVersion, LEGAL_CONSENT_VERSION);
  assert.equal(rec.acceptedLegal, true);
  assert.deepEqual(rec.meta, { collection: "100 Mujeres" });
});

test("SEO y prerender: las 13 rutas coinciden en PRERENDER_ROUTES, SEO_ROUTES y sitemap.xml", () => {
  assert.equal(PRERENDER_ROUTES.length, 13);
  const sitemap = fs.readFileSync(path.join(rootDir, "public/sitemap.xml"), "utf8");
  for (const route of PRERENDER_ROUTES) {
    assert.ok(SEO_ROUTES[route], `Falta SEO_ROUTES[${route}]`);
    const locUrl = `https://mentesmaestraseditorial.com${route}`;
    assert.ok(sitemap.includes(`<loc>${locUrl}</loc>`), `Falta ${locUrl} en sitemap.xml`);
  }
  assert.equal(normalizeSeoPath("/100-mujeres.html"), "/100-mujeres");
  assert.equal(normalizeSeoPath("/index.html"), "/");
});

test("Seguridad y Hostinger: public/.htaccess existe con encabezados y reglas obligatorias", () => {
  const ht = fs.readFileSync(path.join(rootDir, "public/.htaccess"), "utf8");
  for (const token of [
    "DirectorySlash Off",
    "Strict-Transport-Security",
    "Content-Security-Policy",
    "X-Content-Type-Options",
    "X-Frame-Options",
    "crm.mentesmaestraseditorial.com",
  ]) {
    assert.ok(ht.includes(token), `Falta "${token}" en public/.htaccess`);
  }
});

test("Dist prerenderizado: jerarquía H1/H2/H3 sin saltos, 0 enlaces zyrosite y 0 WhatsApp con +", () => {
  const distDir = path.join(rootDir, "dist");
  assert.ok(fs.existsSync(distDir), "Falta carpeta dist/");

  for (const route of PRERENDER_ROUTES) {
    const filePath =
      route === "/"
        ? path.join(distDir, "index.html")
        : path.join(distDir, route.slice(1), "index.html");
    assert.ok(fs.existsSync(filePath), `Falta HTML prerenderizado para ${route}`);
    const html = fs.readFileSync(filePath, "utf8");
    assert.ok(!/assets\.zyrosite\.com/i.test(html), `Queda referencia zyrosite en ${route}`);
    assert.ok(
      !/api\.whatsapp\.com\/send\?phone=\+/i.test(html),
      `Queda WhatsApp + en ${route}`,
    );

    const mainHtml = html.split("<main")[1] || html;
    const hs = [...mainHtml.matchAll(/<h([1-6])\b/g)].map((m) => Number(m[1]));
    assert.equal(
      hs.filter((x) => x === 1).length,
      1,
      `Ruta ${route} debe tener exactamente un <h1>`,
    );
    for (let i = 1; i < hs.length; i++) {
      assert.ok(
        hs[i] <= hs[i - 1] + 1,
        `Salto de encabezado h${hs[i - 1]} -> h${hs[i]} en ${route}`,
      );
    }
  }
});
