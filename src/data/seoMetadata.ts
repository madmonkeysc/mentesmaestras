import { MM_DATA, type CatalogBook, type Coauthor } from "@/data/editorialData";

export const SITE_URL = "https://mentesmaestraseditorial.com";
export const SITE_NAME = "Mentes Maestras Editorial";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/assets/img/og/default.jpg`;
export const DEFAULT_OG_IMAGE_WIDTH = 1200;
export const DEFAULT_OG_IMAGE_HEIGHT = 896;
export const DEFAULT_ROBOTS =
  "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

export interface RouteSeoMeta {
  path: string;
  title: string;
  description: string;
  ogType: "website" | "article";
  breadcrumbLabel: string;
  ogImage?: string;
  ogImageWidth?: number;
  ogImageHeight?: number;
  ogImageAlt?: string;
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
    ogImageWidth: 1200,
    ogImageHeight: 1800,
    ogImageAlt: "Portada oficial 100 Mujeres Cambiando el Mundo — Mentes Maestras Editorial",
  },
  "/renuncia": {
    path: "/renuncia",
    title: "Renuncia, Somos Recursos Humanos | Los 10 Autores — Mentes Maestras Editorial",
    description:
      "Conoce la historia y los 10 coautores publicados de Renuncia, Somos Recursos Humanos: Victoria Carrillo, Josué Vázquez, Rodrigo Arciniegas, Francia Medina, Xiomara Anicia Cardoso, Humberto Carosilva, Berenice García, Rosy Toscano, Marisol Aguirre y Luisa Félix.",
    ogType: "website",
    breadcrumbLabel: "Renuncia, Somos Recursos Humanos",
    ogImage: `${SITE_URL}/assets/img/og/renuncia.jpg`,
    ogImageWidth: 1200,
    ogImageHeight: 1800,
    ogImageAlt: "Portada oficial Renuncia, Somos Recursos Humanos — 10 coautores",
  },
  "/fracasa": {
    path: "/fracasa",
    title: "¡Fracasa! Porque el éxito comienza con un tropiezo | Los 10 Autores — Mentes Maestras Editorial",
    description:
      "Descubre la obra y los 10 coautores de ¡Fracasa! Porque el éxito comienza con un tropiezo: Alma Herrera, Denisse Bray, Dr. Fernando Saldaña, Sandra Labra, Miguel Villalobos, Humberto Carosilva, Anabel Martínez, Melisa Esposito, Angélica Carosilva y Eduardo Osorio.",
    ogType: "website",
    breadcrumbLabel: "¡Fracasa!",
    ogImage: `${SITE_URL}/assets/img/og/fracasa.jpg`,
    ogImageWidth: 1200,
    ogImageHeight: 1800,
    ogImageAlt: "Portada oficial ¡Fracasa! Porque el éxito comienza con un tropiezo",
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

function buildPersonNode(coauthor: Coauthor): Record<string, unknown> {
  const sameAs = [coauthor.linkedin, coauthor.website].filter(Boolean);
  return {
    "@type": "Person",
    name: coauthor.name,
    jobTitle: coauthor.role,
    description: coauthor.bio,
    image: `${SITE_URL}${coauthor.photo}`,
    ...(sameAs.length ? { sameAs } : {}),
  };
}

function resolveBookUrl(book: CatalogBook): string {
  if (book.internalRoute) return `${SITE_URL}${book.internalRoute}`;
  if (book.externalUrl) {
    return book.externalUrl.startsWith("/") ? `${SITE_URL}${book.externalUrl}` : book.externalUrl;
  }
  return `${SITE_URL}/catalogo#${book.id}`;
}

function buildBookNode(book: CatalogBook): Record<string, unknown> {
  const node: Record<string, unknown> = {
    "@type": "Book",
    name: book.title,
    description: book.summary,
    inLanguage: "es-MX",
    image: `${SITE_URL}${book.cover}`,
    url: resolveBookUrl(book),
    genre: book.categoryLabel,
    publisher: { "@id": `${SITE_URL}/#organization` },
    author: {
      "@type": "Person",
      name: book.author ?? MM_DATA.brand.name,
    },
  };

  if (book.price > 0) {
    node.offers = {
      "@type": "Offer",
      price: book.price,
      priceCurrency: "MXN",
      availability: "https://schema.org/InStock",
      url: resolveBookUrl(book),
    };
  } else if (book.isFree) {
    node.offers = {
      "@type": "Offer",
      price: 0,
      priceCurrency: "MXN",
      availability: "https://schema.org/InStock",
      url: resolveBookUrl(book),
    };
  }

  return node;
}

export function getJsonLdForPath(pathname: string): Record<string, unknown> {
  const normalized = normalizeSeoPath(pathname);
  const seo = getSeoForPath(normalized);
  const canonicalUrl = `${SITE_URL}${seo.path === "/" ? "/" : seo.path}`;
  const ogImage = seo.ogImage ?? DEFAULT_OG_IMAGE;
  const ogW = seo.ogImageWidth ?? DEFAULT_OG_IMAGE_WIDTH;
  const ogH = seo.ogImageHeight ?? DEFAULT_OG_IMAGE_HEIGHT;

  const organizationNode = {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: MM_DATA.brand.name,
    alternateName: ["Mentes Maestras", "Editorial Mentes Maestras"],
    legalName: MM_DATA.brand.legalName,
    slogan: MM_DATA.brand.tagline,
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/favicon-512x512.png`,
      width: 512,
      height: 512,
    },
    image: DEFAULT_OG_IMAGE,
    description:
      "Editorial independiente en México y Latinoamérica especializada en posicionamiento de marca personal mediante libros individuales y colecciones colaborativas, con registro ISBN, acompañamiento en 5 fases y distribución internacional.",
    email: MM_DATA.contact.email,
    telephone: "+52-56-4203-1241",
    publishingPrinciples: `${SITE_URL}/terminos`,
    knowsAbout: [
      "Posicionamiento de marca personal con libros",
      "Publicación de libros individuales",
      "Coautoría en libros colaborativos",
      "Corrección ortotipográfica y maquetación editorial",
      "Distribución de libros en Amazon",
      "Liderazgo femenino y 100 Mujeres Cambiando el Mundo",
      "Recursos Humanos y cultura organizacional",
    ],
    founder: {
      "@type": "Person",
      name: "Humberto Carosilva",
      jobTitle: "Fundador y Director Editorial",
      url: "https://www.humbertocarosilva.com",
      sameAs: [MM_DATA.contact.social.linkedinFounder, "https://www.humbertocarosilva.com"],
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "editorial y perfilamiento de autores",
      telephone: "+52-56-4203-1241",
      email: MM_DATA.contact.email,
      url: `${SITE_URL}/contacto`,
      availableLanguage: ["es"],
      areaServed: ["MX", "ES", "US", "LATAM"],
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
      MM_DATA.contact.storeUrl,
      MM_DATA.contact.social.linkedinFounder,
      MM_DATA.contact.amazonRenunciaUrl,
    ].filter(Boolean),
  };

  const websiteNode = {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE_NAME,
    description:
      "Sitio oficial de Mentes Maestras Editorial: publicación de libros individuales, coautorías estratégicas, catálogo editorial y guías para autores.",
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

  const webPageType =
    normalized === "/contacto"
      ? "ContactPage"
      : normalized === "/catalogo" || normalized === "/guias" || normalized === "/se-autor"
        ? "CollectionPage"
        : "WebPage";

  const graph: Array<Record<string, unknown>> = [
    organizationNode,
    websiteNode,
    {
      "@type": webPageType,
      "@id": `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: seo.title,
      description: seo.description,
      inLanguage: "es-MX",
      dateModified: "2026-12-03",
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: ogImage,
        width: ogW,
        height: ogH,
      },
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: breadcrumbItems,
    },
  ];

  if (
    normalized === "/" ||
    normalized === "/sello-editorial" ||
    normalized === "/diagnostico" ||
    normalized === "/100-mujeres"
  ) {
    const faqs =
      normalized === "/100-mujeres"
        ? MM_DATA.faqs.filter((_, idx) => [0, 1, 4, 5, 7, 8].includes(idx))
        : MM_DATA.faqs;
    graph.push({
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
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
        "Acompañamiento editorial integral en 5 fases: arquitectura comercial, escritura guiada (10 sesiones grupales y 3 sesiones 1 a 1), informe de lectura y corrección, maquetación y portada, registro ISBN y publicación en Amazon.",
    });
  }

  if (normalized === "/sello-editorial") {
    graph.push({
      "@type": "HowTo",
      name: "Cómo publicar tu libro propio en 5 fases con Mentes Maestras Editorial",
      description:
        "Ruta integral de 3 a 5 meses para convertir tu metodología profesional en un libro publicado con ISBN y presencia internacional.",
      totalTime: "P16W",
      step: MM_DATA.selloPhases.map((phase, idx) => ({
        "@type": "HowToStep",
        position: idx + 1,
        name: `${phase.title} (${phase.duration})`,
        text: `${phase.summary} Entregables: ${phase.deliverables.join(" ")}`,
        url: `${SITE_URL}/sello-editorial#${phase.id}`,
      })),
    });
  }

  if (normalized === "/se-autor") {
    graph.push({
      "@type": "ItemList",
      name: "7 colecciones de libros colaborativos — Mentes Maestras Editorial",
      itemListElement: MM_DATA.collaborativeBooks.map((col, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        item: {
          "@type": "CreativeWork",
          name: col.title,
          description: `${col.summary} Público objetivo: ${col.audience}`,
          url: col.id === "100-mujeres" ? `${SITE_URL}/100-mujeres` : `${SITE_URL}/se-autor`,
          encoding: {
            "@type": "MediaObject",
            contentUrl: `${SITE_URL}${col.pdfUrl}`,
            encodingFormat: "application/pdf",
          },
          publisher: { "@id": `${SITE_URL}/#organization` },
        },
      })),
    });

    graph.push({
      "@type": "ItemList",
      name: "Coautores publicados bajo Mentes Maestras Editorial",
      itemListElement: MM_DATA.coauthors.map((author, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        item: buildPersonNode(author),
      })),
    });
  }

  if (normalized === "/") {
    const spotlightBooks = MM_DATA.catalog.filter((b) =>
      [
        "100-mujeres-cambiando-el-mundo",
        "renuncia",
        "fracasa",
        "el-ultimo-fracaso",
        "hackea-tu-cuerpo",
        "revolucion-mental",
      ].includes(b.id),
    );

    graph.push({
      "@type": "ItemList",
      name: "Obras destacadas de Mentes Maestras Editorial",
      itemListElement: spotlightBooks.map((book, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        item: buildBookNode(book),
      })),
    });
  }

  if (normalized === "/catalogo") {
    graph.push({
      "@type": "ItemList",
      name: "Catálogo completo de Mentes Maestras Editorial",
      numberOfItems: MM_DATA.catalog.length,
      itemListElement: MM_DATA.catalog.map((book, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        item: buildBookNode(book),
      })),
    });
  }

  if (normalized === "/100-mujeres") {
    const col = MM_DATA.collaborativeBooks[0];
    graph.push({
      "@type": "Book",
      name: col.title,
      alternateName: "100 Mujeres Cambiando el Mundo: El método para vivir sin miedo",
      description: `${col.summary} Convocatoria oficial para coautoras en alianza con Chingonas y Poderosas.`,
      inLanguage: "es-MX",
      image: `${SITE_URL}/assets/img/covers/100-mujeres.webp`,
      url: `${SITE_URL}/100-mujeres`,
      workExample: {
        "@type": "DigitalDocument",
        name: "Ficha técnica oficial 100 Mujeres Cambiando el Mundo (PDF)",
        url: `${SITE_URL}${col.pdfUrl}`,
        encodingFormat: "application/pdf",
      },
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
      inLanguage: "es-MX",
      bookFormat: "https://schema.org/Paperback",
      image: `${SITE_URL}/assets/img/book-mockup-renuncia.webp`,
      url: `${SITE_URL}/renuncia`,
      publisher: { "@id": `${SITE_URL}/#organization` },
      author: renunciaAuthors.map(buildPersonNode),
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
      inLanguage: "es-MX",
      numberOfPages: 291,
      bookFormat: "https://schema.org/Paperback",
      image: `${SITE_URL}/assets/img/covers/fracasa.webp`,
      url: `${SITE_URL}/fracasa`,
      publisher: { "@id": `${SITE_URL}/#organization` },
      author: fracasaAuthors.map((coauthor) => ({
        ...buildPersonNode(coauthor),
        ...(coauthor.chapterTitle
          ? {
            subjectOf: {
              "@type": "Chapter",
              name: coauthor.chapterTitle,
              description: coauthor.chapterSummary,
            },
          }
          : {}),
      })),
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
      "@type": "Blog",
      name: "Guías Editoriales de Mentes Maestras",
      description:
        "Guías prácticas sobre marca personal para autores, cómo empezar a escribir un libro desde cero y los 10 pasos para publicar con éxito.",
      inLanguage: "es-MX",
      publisher: { "@id": `${SITE_URL}/#organization` },
      blogPost: MM_DATA.guides.map((guide) => ({
        "@type": "BlogPosting",
        headline: guide.title,
        description: guide.excerpt,
        articleSection: guide.tag,
        inLanguage: "es-MX",
        url: `${SITE_URL}/guias#${guide.id}`,
        author: { "@id": `${SITE_URL}/#organization` },
        publisher: { "@id": `${SITE_URL}/#organization` },
        articleBody: guide.sections
          .map((sec) =>
            [sec.heading, ...(sec.paragraphs ?? []), ...(sec.list ?? [])].join(" "),
          )
          .join(" "),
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
  const ogWidth = seo.ogImageWidth ?? DEFAULT_OG_IMAGE_WIDTH;
  const ogHeight = seo.ogImageHeight ?? DEFAULT_OG_IMAGE_HEIGHT;
  const ogAlt = seo.ogImageAlt ?? seo.title;
  const robots = seo.robots ?? DEFAULT_ROBOTS;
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
    `<meta property="og:image:width" content="${ogWidth}" />`,
    `<meta property="og:image:height" content="${ogHeight}" />`,
    `<meta property="og:image:alt" content="${escapeAttr(ogAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeAttr(seo.title)}" />`,
    `<meta name="twitter:description" content="${escapeAttr(seo.description)}" />`,
    `<meta name="twitter:image" content="${escapeAttr(ogImage)}" />`,
    `<meta name="twitter:image:alt" content="${escapeAttr(ogAlt)}" />`,
    `<script id="mm-jsonld" type="application/ld+json">${jsonLd}</script>`,
  ].join("\n    ");
}
