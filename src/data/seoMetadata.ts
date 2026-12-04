import { MM_DATA } from "@/data/editorialData";

export const SITE_URL = "https://mentesmaestraseditorial.com";
export const SITE_NAME = "Mentes Maestras Editorial";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/assets/img/og/default.jpg`;

export interface RouteSeoMeta {
  path: string;
  title: string;
  description: string;
  ogType: "website" | "article";
  breadcrumbLabel: string;
  ogImage?: string;
  robots?: string;
}

export const PRERENDER_ROUTES = [
  "/",
  "/sello-editorial",
  "/se-autor",
  "/100-mujeres",
  "/renuncia",
  "/fracasa",
  "/catalogo",
  "/guias",
  "/diagnostico",
  "/contacto",
  "/privacidad",
  "/reembolsos",
  "/terminos",
] as const;

export const SEO_ROUTES: Record<string, RouteSeoMeta> = {
  "/": {
    path: "/",
    title: "Mentes Maestras Editorial | Posicionamiento de Marca Personal con Libros",
    description:
      "Editorial en México y Latinoamérica especializada en posicionamiento de marca personal con libros individuales y coautorías estratégicas. Visualiza tu libro en 3D, perfila tu proyecto y publica con estándar profesional.",
    ogType: "website",
    breadcrumbLabel: "Inicio",
  },
  "/sello-editorial": {
    path: "/sello-editorial",
    title: "Sello Editorial Integral | Publica Tu Libro Propio — Mentes Maestras",
    description:
      "Publica tu libro propio en 5 fases acompañadas: diagnóstico e índice, edición profesional, diseño y maquetación, distribución en Amazon y lanzamiento estratégico.",
    ogType: "website",
    breadcrumbLabel: "Sello Editorial",
  },
  "/se-autor": {
    path: "/se-autor",
    title: "Sé Coautor | 7 Libros Colaborativos — Mentes Maestras Editorial",
    description:
      "Únete a una de nuestras 7 colecciones colaborativas, valida tu marca personal junto a líderes de tu industria y conoce casos publicados como Renuncia, Somos Recursos Humanos.",
    ogType: "website",
    breadcrumbLabel: "Sé Coautor",
  },
  "/100-mujeres": {
    path: "/100-mujeres",
    title: "100 Mujeres Cambiando el Mundo | Convocatoria Oficial para Coautoras",
    description:
      "Forma parte de 100 Mujeres Cambiando el Mundo: El método para vivir sin miedo. Convocatoria colaborativa insignia de Mentes Maestras Editorial junto a Chingonas y Poderosas.",
    ogType: "website",
    breadcrumbLabel: "100 Mujeres Cambiando el Mundo",
    ogImage: `${SITE_URL}/assets/img/og/100-mujeres.jpg`,
  },
  "/renuncia": {
    path: "/renuncia",
    title: "Renuncia, Somos Recursos Humanos | Los 10 Autores — Mentes Maestras Editorial",
    description:
      "Conoce la historia y los 10 coautores publicados de Renuncia, Somos Recursos Humanos: Victoria Carrillo, Josué Vázquez, Rodrigo Arciniegas, Francia Medina, Xiomara Anicia Cardoso, Humberto Carosilva, Berenice García, Rosy Toscano, Marisol Aguirre y Luisa Félix.",
    ogType: "website",
    breadcrumbLabel: "Renuncia, Somos Recursos Humanos",
    ogImage: `${SITE_URL}/assets/img/og/renuncia.jpg`,
  },
  "/fracasa": {
    path: "/fracasa",
    title: "¡Fracasa! Porque el éxito comienza con un tropiezo | Los 10 Autores — Mentes Maestras Editorial",
    description:
      "Descubre la obra y los 10 coautores de ¡Fracasa! Porque el éxito comienza con un tropiezo: Alma Herrera, Denisse Bray, Dr. Fernando Saldaña, Sandra Labra, Miguel Villalobos, Humberto Carosilva, Anabel Martínez, Melisa Esposito, Angélica Carosilva y Eduardo Osorio.",
    ogType: "website",
    breadcrumbLabel: "¡Fracasa!",
    ogImage: `${SITE_URL}/assets/img/og/fracasa.jpg`,
  },
  "/catalogo": {
    path: "/catalogo",
    title: "Catálogo Editorial | Libros, Guías y Recursos Gratuitos — Mentes Maestras",
    description:
      "Explora libros publicados como Renuncia, ¡Fracasa! y El Último Fracaso, próximos lanzamientos como Hackea tu Cuerpo y Revolución Mental, y guías gratuitas para escritores.",
    ogType: "website",
    breadcrumbLabel: "Catálogo",
  },
  "/guias": {
    path: "/guias",
    title: "Guías Editoriales para Autores | Marca Personal y Estructura de Libros",
    description:
      "Guías prácticas de Mentes Maestras Editorial para definir tu marca personal con un libro, estructurar capítulos desde cero y evitar errores al autopublicar.",
    ogType: "article",
    breadcrumbLabel: "Guías",
  },
  "/diagnostico": {
    path: "/diagnostico",
    title: "Diagnóstico de Autor en 60 Segundos | Ruta Editorial Personalizada",
    description:
      "Responde 4 preguntas y descubre si te conviene publicar un libro individual bajo nuestro Sello Editorial, sumarte a una coautoría o iniciar desde cero.",
    ogType: "website",
    breadcrumbLabel: "Diagnóstico",
  },
  "/contacto": {
    path: "/contacto",
    title: "Contacto y Perfilamiento Editorial | Mentes Maestras Editorial",
    description:
      "Habla con el equipo de Mentes Maestras Editorial en Querétaro, México. Atendemos publicación individual, postulación a 100 Mujeres y pedidos de catálogo por WhatsApp y correo.",
    ogType: "website",
    breadcrumbLabel: "Contacto",
  },
  "/privacidad": {
    path: "/privacidad",
    title: "Política de Privacidad y Derechos ARCO | Mentes Maestras Editorial",
    description:
      "Aviso de privacidad integral conforme a la LFPDPPP para autores, coautores y lectores de Mentes Maestras Editorial.",
    ogType: "website",
    breadcrumbLabel: "Privacidad",
  },
  "/reembolsos": {
    path: "/reembolsos",
    title: "Política de No Reembolso, Plazos y Condiciones | Mentes Maestras Editorial",
    description:
      "Regla estricta de cero reembolsos informada desde la primera sesión, naturaleza estimada de plazos editoriales, facultad de cambio de enfoque en coautorías y reglas de reposición.",
    ogType: "website",
    breadcrumbLabel: "Política de Reembolso",
  },
  "/terminos": {
    path: "/terminos",
    title: "Términos y Condiciones Editoriales | Mentes Maestras Editorial",
    description:
      "Términos y Condiciones Generales: exclusividad de comercialización en línea y físico para la Editorial, responsabilidad promocional de marca personal e ingresos proporcionales en coautorías.",
    ogType: "website",
    breadcrumbLabel: "Términos y Condiciones",
  },
};

export function normalizeSeoPath(pathname: string): string {
  const clean = pathname.split("?")[0].split("#")[0].replace(/\.html$/i, "");
  if (!clean || clean === "/index") return "/";
  return clean.length > 1 && clean.endsWith("/") ? clean.slice(0, -1) : clean;
}

export function getSeoForPath(pathname: string): RouteSeoMeta {
  const normalized = normalizeSeoPath(pathname);
  return (
    SEO_ROUTES[normalized] ?? {
      path: normalized,
      title: "Página no encontrada | Mentes Maestras Editorial",
      description:
        "Explora el catálogo, el Sello Editorial y las convocatorias activas de Mentes Maestras Editorial.",
      ogType: "website",
      breadcrumbLabel: "No encontrada",
      robots: "noindex, follow",
    }
  );
}

export function getJsonLdForPath(pathname: string): Record<string, unknown> {
  const normalized = normalizeSeoPath(pathname);
  const seo = getSeoForPath(normalized);
  const canonicalUrl = `${SITE_URL}${seo.path === "/" ? "/" : seo.path}`;

  const organizationNode = {
    "@type": ["Organization", "Publisher"],
    "@id": `${SITE_URL}/#organization`,
    name: MM_DATA.brand.name,
    legalName: MM_DATA.brand.legalName,
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/assets/img/logo-white.png`,
    },
    description:
      "Editorial independiente en México especializada en posicionamiento de marca personal mediante libros individuales y colecciones colaborativas.",
    email: MM_DATA.contact.email,
    telephone: "+52-56-4203-1241",
    founder: {
      "@type": "Person",
      name: "Humberto Carosilva",
      sameAs: MM_DATA.contact.social.linkedinFounder,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "Lomas del Mirador 117",
      addressLocality: "Ciudad Corregidora",
      addressRegion: "Querétaro",
      postalCode: "76116",
      addressCountry: "MX",
    },
    areaServed: ["MX", "ES", "US", "LATAM"],
    sameAs: [
      MM_DATA.contact.social.linkedinFounder,
      MM_DATA.contact.amazonRenunciaUrl,
    ].filter(Boolean),
  };

  const websiteNode = {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE_NAME,
    inLanguage: "es-MX",
    publisher: { "@id": `${SITE_URL}/#organization` },
  };

  const breadcrumbItems: Array<Record<string, unknown>> = [
    {
      "@type": "ListItem",
      position: 1,
      name: "Inicio",
      item: `${SITE_URL}/`,
    },
  ];
  if (seo.path !== "/") {
    breadcrumbItems.push({
      "@type": "ListItem",
      position: 2,
      name: seo.breadcrumbLabel,
      item: canonicalUrl,
    });
  }

  const graph: Array<Record<string, unknown>> = [
    organizationNode,
    websiteNode,
    {
      "@type": "WebPage",
      "@id": `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: seo.title,
      description: seo.description,
      inLanguage: "es-MX",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: breadcrumbItems,
    },
  ];

  if (normalized === "/" || normalized === "/sello-editorial" || normalized === "/diagnostico") {
    graph.push({
      "@type": "FAQPage",
      mainEntity: MM_DATA.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.a,
        },
      })),
    });
  }

  if (normalized === "/" || normalized === "/sello-editorial" || normalized === "/se-autor") {
    graph.push({
      "@type": "Service",
      name: "Publicación de Libros para Marca Personal (Sello Editorial y Coautoría)",
      provider: { "@id": `${SITE_URL}/#organization` },
      serviceType: ["Edición de libros individuales", "Coautoría en libros colaborativos"],
      areaServed: "México, Latinoamérica, España y Estados Unidos",
      description:
        "Acompañamiento editorial integral en 5 fases: definición comercial, corrección de estilo, diseño de portada, maquetación, distribución en Amazon y estrategia de lanzamiento.",
    });
  }

  if (normalized === "/" || normalized === "/catalogo") {
    const spotlightBooks = MM_DATA.catalog.filter((b) =>
      [
        "100-mujeres-cambiando-el-mundo",
        "renuncia",
        "fracasa",
        "el-ultimo-fracaso",
        "hackea-tu-cuerpo",
        "revolucion-mental",
      ].includes(b.id)
    );

    graph.push({
      "@type": "ItemList",
      name: "Obras destacadas de Mentes Maestras Editorial",
      itemListElement: spotlightBooks.map((book, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        item: {
          "@type": "Book",
          name: book.title,
          description: book.summary,
          inLanguage: "es",
          image: `${SITE_URL}${book.cover}`,
          url: book.externalUrl
            ? book.externalUrl.startsWith("/")
              ? `${SITE_URL}${book.externalUrl}`
              : book.externalUrl
            : `${SITE_URL}/catalogo#${book.id}`,
          publisher: { "@id": `${SITE_URL}/#organization` },
          author: {
            "@type": "Person",
            name: book.author ?? MM_DATA.brand.name,
          },
          ...(book.price > 0
            ? {
                offers: {
                  "@type": "Offer",
                  price: book.price,
                  priceCurrency: "MXN",
                  availability: "https://schema.org/InStock",
                },
              }
            : {}),
        },
      })),
    });
  }

  if (normalized === "/100-mujeres") {
    const col = MM_DATA.collaborativeBooks[0];
    graph.push({
      "@type": "Book",
      name: col.title,
      description: col.summary,
      inLanguage: "es",
      image: `${SITE_URL}/assets/img/covers/100-mujeres.webp`,
      url: `${SITE_URL}/100-mujeres`,
      publisher: { "@id": `${SITE_URL}/#organization` },
    });
  }

  if (normalized === "/renuncia") {
    const renunciaBook = MM_DATA.catalog.find((b) => b.id === "renuncia");
    const renunciaAuthors = MM_DATA.coauthors.filter(
      (a) => !a.books || a.books.includes("renuncia"),
    );
    graph.push({
      "@type": "Book",
      name: renunciaBook?.title ?? "Renuncia, Somos Recursos Humanos",
      description: renunciaBook?.summary,
      inLanguage: "es",
      image: `${SITE_URL}/assets/img/book-mockup-renuncia.webp`,
      url: `${SITE_URL}/renuncia`,
      publisher: { "@id": `${SITE_URL}/#organization` },
      author: renunciaAuthors.map((coauthor) => {
        const sameAs = [coauthor.linkedin, coauthor.website].filter(Boolean);
        return {
          "@type": "Person",
          name: coauthor.name,
          ...(sameAs.length ? { sameAs } : {}),
        };
      }),
      offers: {
        "@type": "Offer",
        price: renunciaBook?.price ?? 297,
        priceCurrency: "MXN",
        availability: "https://schema.org/InStock",
        url: MM_DATA.contact.amazonRenunciaUrl,
      },
    });
  }

  if (normalized === "/fracasa") {
    const fracasaBook = MM_DATA.catalog.find((b) => b.id === "fracasa");
    const fracasaAuthors = MM_DATA.coauthors.filter((a) => a.books?.includes("fracasa"));
    graph.push({
      "@type": "Book",
      name: fracasaBook?.title ?? "¡Fracasa! Porque el éxito comienza con un tropiezo",
      description: fracasaBook?.summary,
      inLanguage: "es",
      image: `${SITE_URL}/assets/img/covers/fracasa.webp`,
      url: `${SITE_URL}/fracasa`,
      publisher: { "@id": `${SITE_URL}/#organization` },
      author: fracasaAuthors.map((coauthor) => {
        const sameAs = [coauthor.linkedin, coauthor.website].filter(Boolean);
        return {
          "@type": "Person",
          name: coauthor.name,
          ...(sameAs.length ? { sameAs } : {}),
        };
      }),
      offers: {
        "@type": "Offer",
        price: fracasaBook?.price ?? 407,
        priceCurrency: "MXN",
        availability: "https://schema.org/InStock",
        url: `${SITE_URL}/fracasa`,
      },
    });
  }

  if (normalized === "/guias") {
    graph.push({
      "@type": "CollectionPage",
      name: "Guías Editoriales de Mentes Maestras",
      hasPart: MM_DATA.guides.map((guide) => ({
        "@type": "Article",
        headline: guide.title,
        description: guide.excerpt,
        inLanguage: "es",
        url: `${SITE_URL}/guias#${guide.id}`,
        publisher: { "@id": `${SITE_URL}/#organization` },
      })),
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

function escapeAttr(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function escapeHtml(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export function buildStaticHeadHtml(pathname: string): string {
  const seo = getSeoForPath(pathname);
  const canonical = `${SITE_URL}${seo.path === "/" ? "/" : seo.path}`;
  const ogImage = seo.ogImage ?? DEFAULT_OG_IMAGE;
  const robots = seo.robots ?? "index, follow";
  const jsonLd = JSON.stringify(getJsonLdForPath(pathname)).replace(/<\//g, "<\\/");

  return [
    `<title>${escapeHtml(seo.title)}</title>`,
    `<meta name="description" content="${escapeAttr(seo.description)}" />`,
    `<meta name="robots" content="${escapeAttr(robots)}" />`,
    `<link rel="canonical" href="${escapeAttr(canonical)}" />`,
    `<meta property="og:type" content="${seo.ogType}" />`,
    `<meta property="og:site_name" content="${escapeAttr(SITE_NAME)}" />`,
    `<meta property="og:locale" content="es_MX" />`,
    `<meta property="og:url" content="${escapeAttr(canonical)}" />`,
    `<meta property="og:title" content="${escapeAttr(seo.title)}" />`,
    `<meta property="og:description" content="${escapeAttr(seo.description)}" />`,
    `<meta property="og:image" content="${escapeAttr(ogImage)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeAttr(seo.title)}" />`,
    `<meta name="twitter:description" content="${escapeAttr(seo.description)}" />`,
    `<meta name="twitter:image" content="${escapeAttr(ogImage)}" />`,
    `<script id="mm-jsonld" type="application/ld+json">${jsonLd}</script>`,
  ].join("\n    ");
}
