import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import {
  DEFAULT_OG_IMAGE,
  DEFAULT_OG_IMAGE_HEIGHT,
  DEFAULT_OG_IMAGE_WIDTH,
  DEFAULT_ROBOTS,
  SITE_NAME,
  SITE_URL,
  getJsonLdForPath,
  getSeoForPath,
} from "@/data/seoMetadata";

function upsertMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

export function SeoHead() {
  const { pathname } = useLocation();

  useEffect(() => {
    const seo = getSeoForPath(pathname);
    const canonical = `${SITE_URL}${seo.path === "/" ? "/" : seo.path}`;
    const ogImage = seo.ogImage ?? DEFAULT_OG_IMAGE;
    const ogWidth = String(seo.ogImageWidth ?? DEFAULT_OG_IMAGE_WIDTH);
    const ogHeight = String(seo.ogImageHeight ?? DEFAULT_OG_IMAGE_HEIGHT);
    const ogAlt = seo.ogImageAlt ?? seo.title;
    const robots = seo.robots ?? DEFAULT_ROBOTS;

    document.title = seo.title;
    upsertMeta("name", "description", seo.description);
    upsertMeta("name", "robots", robots);
    upsertLink("canonical", canonical);

    upsertMeta("property", "og:type", seo.ogType);
    upsertMeta("property", "og:site_name", SITE_NAME);
    upsertMeta("property", "og:locale", "es_MX");
    upsertMeta("property", "og:url", canonical);
    upsertMeta("property", "og:title", seo.title);
    upsertMeta("property", "og:description", seo.description);
    upsertMeta("property", "og:image", ogImage);
    upsertMeta("property", "og:image:width", ogWidth);
    upsertMeta("property", "og:image:height", ogHeight);
    upsertMeta("property", "og:image:alt", ogAlt);

    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", seo.title);
    upsertMeta("name", "twitter:description", seo.description);
    upsertMeta("name", "twitter:image", ogImage);
    upsertMeta("name", "twitter:image:alt", ogAlt);

    let script = document.getElementById("mm-jsonld") as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement("script");
      script.id = "mm-jsonld";
      script.type = "application/ld+json";
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(getJsonLdForPath(pathname));
  }, [pathname]);

  return null;
}
