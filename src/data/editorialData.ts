export interface CollaborativeBook {
  id: string;
  title: string;
  tag: string;
  summary: string;
  audience: string;
  pdfUrl: string;
}

export interface Coauthor {
  id: string;
  name: string;
  role: string;
  photo: string;
  linkedin: string;
  website?: string;
  bio: string;
  fullBio?: string[];
  books?: Array<"renuncia" | "fracasa">;
  chapterTitle?: string;
  chapterSummary?: string;
  editionYear?: string;
}

export interface CatalogBook {
  id: string;
  title: string;
  category: "libros" | "proximos" | "negocios" | "trading" | "kids" | "gratuitos";
  categoryLabel: string;
  price: number;
  priceLabel: string;
  cover: string;
  badge: string;
  author?: string;
  internalRoute?: string;
  isFree?: boolean;
  externalUrl?: string;
  externalLabel?: string;
  summary: string;
  highlights: string[];
}

export interface GuideSection {
  heading: string;
  paragraphs?: string[];
  list?: string[];
}

export interface GuideArticle {
  id: string;
  title: string;
  readTime: string;
  tag: string;
  excerpt: string;
  sections: GuideSection[];
}

export interface QuizOption {
  value: string;
  title: string;
  desc: string;
}

export interface QuizStep {
  id: "goal" | "stage" | "focus" | "timeline";
  question: string;
  subtitle: string;
  options: QuizOption[];
}

export interface QuizAnswers {
  goal: string;
  stage: string;
  focus: string;
  timeline: string;
  collabInterest: string;
}

export interface QuizRecommendation {
  routeId: "coautoria" | "sello-integral" | "incubacion";
  badge: string;
  title: string;
  summary: string;
  suggestedCollection: string;
  suggestedBookId: string | null;
  steps: string[];
  primaryActionText: string;
  secondaryUrl: string;
  secondaryLabel: string;
}

export interface SelloPhase {
  id: string;
  code: string;
  title: string;
  duration: string;
  summary: string;
  deliverables: string[];
}

export interface FaqItem {
  q: string;
  a: string;
}

export const MM_DATA = {
  brand: {
    name: "Mentes Maestras Editorial",
    legalName: "Specter Technologies and Consulting S.A.S.",
    tagline: "Damos vida a visiones y construimos legados literarios",
    year: 2026,
    invoiceCutoff: "3 a 5 días antes de terminar el mes en curso",
  },

  contact: {
    whatsappPhone: "525642031241",
    whatsappDisplay: "+52 56 4203 1241",
    email: "contacto@mentesmaestraseditorial.com",
    emailAlt: "mentes.maestraseditorial@gmail.com",
    address: "Lomas del Mirador 117, Ciudad Corregidora, Querétaro, C.P. 76116, México",
    amazonRenunciaUrl: "https://a.co/d/c2id7Mp",
    social: {
      whatsapp:
        "https://api.whatsapp.com/send?phone=+525642031241&text=Hola%2C%20quiero%20informaci%C3%B3n%20para%20posicionar%20mi%20marca%20personal%20con%20un%20libro.",
      linkedinFounder: "https://www.linkedin.com/in/hcarosilva/",
      instagram: "",
      facebook: "",
      x: "",
    },
  },

  collaborativeBooks: [
    {
      id: "100-mujeres",
      title: "100 Mujeres Cambiando el Mundo",
      tag: "En alianza con Chingonas y Poderosas",
      summary:
        "Una obra colectiva de fuerza, resiliencia y liderazgo femenino diseñada para proyectar tu historia profesional y personal en un testimonio de alcance global.",
      audience:
        "Mujeres líderes, empresarias, especialistas y agentes de cambio que desean dejar huella y fortalecer su autoridad.",
      pdfUrl: "https://assets.zyrosite.com/AMqxN9pKkpSwr7xD/100-mujeres---mentes-maestras-YD0vKr7O8VcrGX9p.pdf",
    },
    {
      id: "lideres-ec",
      title: "Líderes Emprende Chingón",
      tag: "Colección de liderazgo y negocio",
      summary:
        "Reúne a fundadores, directivos y mentores que comparten aprendizajes reales de estrategia, ejecución y mentalidad empresarial.",
      audience:
        "Emprendedores, consultores y líderes de negocio que buscan posicionarse frente a clientes corporativos y audiencias digitales.",
      pdfUrl: "https://assets.zyrosite.com/AMqxN9pKkpSwr7xD/liideres-ec---mentes-maestras-dJoNKl89XRh7BJDO.pdf",
    },
    {
      id: "recursos-humanos",
      title: "Recursos Humanos",
      tag: "Colección de talento y cultura",
      summary:
        "Experiencias prácticas sobre gestión del talento, transformación cultural y liderazgo humano dentro de las organizaciones.",
      audience:
        "Directores, gerentes y consultores de Capital Humano que desean consolidar su voz en el sector.",
      pdfUrl: "https://assets.zyrosite.com/AMqxN9pKkpSwr7xD/recursos-humanos---mentes-maestras-m5Kr0Pe1RXH6jlK1.pdf",
    },
    {
      id: "empleabilidad",
      title: "Empleabilidad",
      tag: "Colección de carrera y desarrollo",
      summary:
        "Claves actuales de atracción de talento, marca profesional, reconversión laboral y crecimiento estratégico en el mercado.",
      audience:
        "Especialistas en desarrollo profesional, reclutamiento, coaching ejecutivo y mentores de carrera.",
      pdfUrl: "https://assets.zyrosite.com/AMqxN9pKkpSwr7xD/empleabilidad---mentes-maestras-mk35Vl0Rg4Iz2k5n.pdf",
    },
    {
      id: "inspirando-mujeres",
      title: "Inspirando Mujeres",
      tag: "Colección de impacto y mentoría",
      summary:
        "Relatos y metodologías de mujeres que transformaron obstáculos en propósito, comunidad y proyectos sostenibles.",
      audience:
        "Mentoras, coaches, autoras emergentes y profesionistas comprometidas con inspirar a nuevas generaciones.",
      pdfUrl: "https://assets.zyrosite.com/AMqxN9pKkpSwr7xD/inspirando-mujeres---mentes-maestras-6-dWx0KnGRoEfl25v6.pdf",
    },
    {
      id: "emprendimiento",
      title: "Emprendimiento",
      tag: "Colección de creación de valor",
      summary:
        "Lecciones concretas sobre validación de ideas, ventas, resiliencia y construcción de empresas rentables desde la experiencia.",
      audience:
        "Fundadores, creadores de productos y asesores que desean respaldar su metodología en un libro publicado.",
      pdfUrl: "https://assets.zyrosite.com/AMqxN9pKkpSwr7xD/emprendimiento---mentes-maestras-5-A1ar0eDMROu5GD4O.pdf",
    },
    {
      id: "finanzas",
      title: "Finanzas",
      tag: "Colección de educación financiera",
      summary:
        "Principios claros para tomar mejores decisiones patrimoniales, de inversión y de salud financiera personal o corporativa.",
      audience:
        "Asesores financieros, contadores, educadores económicos e inversionistas que buscan confianza y alcance.",
      pdfUrl: "https://assets.zyrosite.com/AMqxN9pKkpSwr7xD/finanzas-ficha---mentes-maestras-AR0VKenrNOSn34V7.pdf",
    },
  ] satisfies CollaborativeBook[],

  coauthors: [
    {
      id: "victoria-carrillo",
      name: "Victoria Carrillo",
      role: "Coautora · Desarrollo humano y coaching organizacional",
      photo: "/assets/img/authors/victoria.jpg",
      linkedin: "https://www.linkedin.com/in/victoria-carrillo-11b49959/",
      books: ["renuncia"],
      editionYear: "Autor 2025",
      bio: "Victoria Eloísa Carrillo Granados es una entusiasta del desarrollo humano y firme defensora del aprendizaje continuo. Posee una maestría en Capital Humano y acumula 10 años de experiencia en diversas áreas de Recursos Humanos dentro del sector automotriz, donde ha impulsado el crecimiento de colaboradores y colegas como coach personal y organizacional.",
      fullBio: [
        "Victoria Eloísa Carrillo Granados es una entusiasta del desarrollo humano y una firme defensora del aprendizaje continuo. Posee una maestría en Capital Humano y acumula 10 años de experiencia en diversas áreas de Recursos Humanos.",
        "A lo largo de su carrera, ha trabajado en empresas del sector automotriz, donde ha impactado positivamente en la vida de colaboradores y colegas. Como coach personal y organizacional, ha tenido la oportunidad de guiar a otros en su crecimiento, ayudándolos a alcanzar su máximo potencial y a desarrollarse plenamente.",
      ],
    },
    {
      id: "josue-vazquez",
      name: "Josué Vázquez (Dr. Moño)",
      role: "Coautor · Capital humano y pensamiento disruptivo",
      photo: "/assets/img/authors/josue.jpg",
      linkedin: "https://www.linkedin.com/in/josuevazquezreyna1976/",
      books: ["renuncia"],
      editionYear: "Autor 2025",
      bio: "Un hombre y un alter ego: Dr. Moño encarna una mente creativa y disruptiva enfocada en pensar fuera de la caja y abrazar los retos. Cuenta con 25 años de experiencia desarrollando, implementando y ejecutando proyectos de desarrollo y capital humano.",
      fullBio: [
        "Un hombre, un alter ego: Dr. Moño encarna una mente creativa y disruptiva cuya esencia es pensar fuera de la caja, gustoso del cambio y los nuevos retos.",
        "Tiene una gran pasión por el desarrollo y el capital humano; 25 años de experiencia lo acompañan desarrollando, implementando y ejecutando proyectos de alto impacto organizacional.",
      ],
    },
    {
      id: "rodrigo-arciniegas",
      name: "Rodrigo Arciniegas",
      role: "Coautor · Socio fundador de Catch Consulting",
      photo: "/assets/img/authors/rodrigo.jpg",
      linkedin: "",
      books: ["renuncia"],
      editionYear: "Autor 2025",
      bio: "Experto en Recursos Humanos radicado en Guanajuato, México, con más de 20 años de trayectoria en sectores automotriz, alimenticio, farmacéutico y de servicios. Ha liderado el arranque de más de 20 compañías y recibido reconocimientos como el Premio Estatal del Trabajo en Guanajuato. Como socio fundador de Catch Consulting, asesora en Capital Humano en México, Colombia y Canadá.",
      fullBio: [
        "Rodrigo Arciniegas es un experto en Recursos Humanos con más de 20 años de experiencia, radicado en Guanajuato, México. Con formación en Relaciones Industriales y posgrados en Desarrollo Organizacional y Derecho Laboral, ha sido un líder clave en el desarrollo del talento humano en sectores como automotriz, alimenticio, farmacéutico y de servicios.",
        "Ha sido Gerente de RRHH en plantas automotrices, liderado el arranque de más de 20 compañías y recibido reconocimientos como el Premio Estatal del Trabajo en Guanajuato y el Premio Estatal de Autoempleo 2006 en Aguascalientes. Actualmente es socio fundador de Catch Consulting, firma con presencia en México, Colombia y Canadá que brinda asesoría estratégica en Capital Humano a más de 1,500 compañías multinacionales.",
      ],
    },
    {
      id: "francia-medina",
      name: "Francia Medina",
      role: "Coautora · Top Voice en atracción de talento",
      photo: "/assets/img/authors/francia.jpg",
      linkedin: "https://www.linkedin.com/in/francia-medina-422857b9/",
      books: ["renuncia"],
      editionYear: "Autor 2025",
      bio: "Licenciada en Gestión del Capital Humano por la Universidad Tecnológica Emiliano Zapata y originaria de Cuernavaca, Morelos. Con más de 6 años de experiencia en las industrias automotriz y metalúrgica, ha sido reconocida como Top Voice en LinkedIn y complementa su labor con estudios en tanatología para integrar empatía y bienestar organizacional.",
      fullBio: [
        "Francia Medina es Licenciada en Gestión del Capital Humano, especializada en atracción de talento, egresada de la Universidad Tecnológica Emiliano Zapata. Nacida en Cuernavaca, Morelos, cuenta con más de 6 años de experiencia en las industrias automotriz y metalúrgica, y ha sido reconocida como Top Voice en LinkedIn por sus aportaciones en recursos humanos.",
        "Actualmente complementa su carrera con estudios en tanatología, lo que le permite integrar una visión integral en la gestión del talento, combinando su experiencia con un enfoque emocional y empático hacia el bienestar de los colaboradores.",
      ],
    },
    {
      id: "xiomara-cardoso",
      name: "Xiomara Anicia Cardoso",
      role: "Coautora · Estrategia y transformación cultural",
      photo: "/assets/img/authors/xiomara.jpg",
      linkedin: "https://www.linkedin.com/in/xiomara-cardoso-7a339b14a/",
      books: ["renuncia"],
      editionYear: "Autor 2025",
      bio: "Xiomara Anicia Cardoso Rodríguez cuenta con 18 años de experiencia en Recursos Humanos en los sectores comercial y manufacturero. Ha liderado proyectos de digitalización de RH, transformación cultural, desarrollo de liderazgo y retención para equilibrar las metas de negocio con el bienestar de las personas.",
      fullBio: [
        "Xiomara Anicia Cardoso Rodríguez cuenta con 18 años de experiencia en Recursos Humanos, desarrollándose en sectores como el comercial y el manufacturero. A lo largo de su trayectoria ha liderado estrategias enfocadas en el desarrollo del talento, la optimización de procesos y el fortalecimiento de la cultura organizacional.",
        "Entre sus logros destacan la digitalización de procesos de RH, proyectos de transformación cultural, desarrollo de liderazgo y estrategias de retención que han generado resultados tangibles en productividad y clima laboral.",
        "Su propósito es potenciar el talento humano y transformar procesos organizacionales, creando empresas competitivas, sostenibles y centradas en las personas.",
      ],
    },
    {
      id: "humberto-carosilva",
      name: "Humberto Carosilva",
      role: "Coautor · Emprendedor serial e IA aplicada",
      photo: "/assets/img/authors/humberto.jpg",
      linkedin: "https://www.linkedin.com/in/hcarosilva/",
      website: "https://www.humbertocarosilva.com",
      books: ["renuncia", "fracasa"],
      chapterTitle: "Crea un MVP que todos amen: cómo crear un producto mínimo viable exitoso",
      chapterSummary:
        "Explica cómo validar una idea de negocio en días y con inversión controlada mediante un Producto Mínimo Viable antes de escalar.",
      editionYear: "Autor 2025",
      bio: "Abogado, emprendedor serial y especialista en inteligencia artificial aplicada con más de una década creando empresas. Speaker internacional certificado y creador de los pódcasts Locos y Emprende Chingón, impulsa comunidades como Chingonas y Poderosas y Mentes Maestras, además del Método Eureka para integrar la IA en las organizaciones.",
      fullBio: [
        "Humberto Carosilva, más que un abogado, es un apasionado emprendedor serial y especialista en inteligencia artificial aplicada. Su experiencia de más de una década en la creación y gestión de empresas ha tejido un universo empresarial enfocado en llevarte más allá de tus límites.",
        "Speaker internacional certificado por Speaker Talent International y la ICSF, y creador de los pódcasts Locos y Emprende Chingón, ha impulsado comunidades en crecimiento como Chingonas y Poderosas y Mentes Maestras, además del Método Eureka para integrar la IA en las organizaciones.",
      ],
    },
    {
      id: "berenice-garcia",
      name: "Berenice García",
      role: "Coautora · Directora de Nóminas y Recursos Humanos",
      photo: "/assets/img/authors/berenice.jpg",
      linkedin: "https://www.linkedin.com/in/carmen-berenice-cruz-garcia-33373b13b/",
      books: ["renuncia"],
      editionYear: "Autor 2025",
      bio: "Nacida en la Ciudad de México y formada en Administración Industrial en la UPIICSA, combina su dirección de Nóminas y Recursos Humanos con diplomados en Mercadotecnia, Cultura Organizacional y Desarrollo Humano. Como escritora especializada en toma de decisiones y autoconocimiento, promueve ambientes laborales conscientes.",
      fullBio: [
        "Berenice García nació en la Ciudad de México y se formó en Administración Industrial en la UPIICSA. Actualmente es directora de Nóminas y Recursos Humanos, acumulando una sólida experiencia en gestión de equipos y procesos organizacionales.",
        "Complementa su formación con diplomados en Mercadotecnia, Cultura Organizacional, Desarrollo Humano y Coaching Oncológico, además de talleres en Pruebas Psicométricas y Nómina. Como escritora especializada en toma de decisiones y autoconocimiento, ofrece herramientas prácticas y reflexivas para transformar los ambientes laborales con conocimiento y empatía.",
      ],
    },
    {
      id: "rosy-toscano",
      name: "Rosy Toscano",
      role: "Coautora · Administración del recurso humano",
      photo: "/assets/img/authors/rosy.jpg",
      linkedin: "https://www.linkedin.com/in/rosy-toscano-aa364a24/",
      books: ["renuncia"],
      editionYear: "Autor 2025",
      bio: "Con más de 25 años de experiencia en la industria maquiladora, desde arranques de plantas de más de 3,000 colaboradores hasta cierres complejos con mínimo impacto laboral, promueve una atención cercana y solidaria guiada por el lema: 'El que no vive para servir, no sirve para vivir'.",
      fullBio: [
        "Con más de 25 años de experiencia en la Administración del Recurso Humano, principalmente en la industria maquiladora, Rosy es una promotora de la excelencia en el servicio y la atención al personal, combinando recursos económicos, recreativos y emocionales para construir ambientes laborales sanos.",
        "Su trayectoria abarca desde el arranque de plantas de más de 3,000 empleados hasta complejos cierres de operaciones con menos de un punto porcentual de demandas. Guiada por el lema «El que no vive para servir, no sirve para vivir», impulsa el trabajo comunitario, la unión y la solidaridad dentro de las organizaciones.",
      ],
    },
    {
      id: "marisol-aguirre",
      name: "Marisol Aguirre",
      role: "Coautora · Coach ontológico y conferencista",
      photo: "/assets/img/authors/marisol.jpg",
      linkedin: "https://www.linkedin.com/in/marisol-aguirre-damax/",
      books: ["renuncia"],
      editionYear: "Autor 2025",
      bio: "Con más de 25 años formando talento en la industria automotriz y el desarrollo personal, es conferencista, coach ontológico, coautora del libro colaborativo LQI 'Empleabilidad', conductora del pódcast 'Positive Influencer', co-conductora de 'Chingonas al Mando' y mentora en 'Wake Up'.",
      fullBio: [
        "Marisol cuenta con más de 25 años de experiencia trabajando con personas en la industria automotriz, recursos humanos, capacitación y desarrollo personal, formando talento y fortaleciendo equipos hacia el éxito personal y organizacional.",
        "Es conferencista, coach ontológico, certificada en liderazgo, emprendedora y coautora del libro colaborativo LQI «Empleabilidad». Conduce el pódcast «Positive Influencer», es co-conductora de «Chingonas al Mando» y participa como mentora en «Wake Up».",
      ],
    },
    {
      id: "luisa-felix",
      name: "Luisa Félix",
      role: "Coautora · Liderazgo gerencial en RH",
      photo: "/assets/img/authors/luisa.jpg",
      linkedin: "https://www.linkedin.com/in/luisa-j-felix-5215a813/",
      books: ["renuncia"],
      editionYear: "Autor 2025",
      bio: "Inició su trayectoria en 1999 dentro de la industria maquiladora y acumula más de una década en posiciones gerenciales en empresas altamente técnicas de hasta 4,000 colaboradores, formando equipos autodirigidos que ponen a las personas en el centro del negocio.",
      fullBio: [
        "La historia de Luisa en el mundo laboral comenzó en 1999 dentro de la industria maquiladora. A lo largo de su trayectoria ha recorrido todas las áreas de Recursos Humanos y acumula más de 10 años en posiciones gerenciales, liderando retos desde empresas altamente técnicas hasta plantas de más de 4,000 colaboradores.",
        "Actualmente continúa activa en la industria maquiladora formando equipos autodirigidos, confiables y apasionados por su rol en Recursos Humanos, porque son quienes cuidan el verdadero corazón de las empresas: la gente.",
      ],
    },
    {
      id: "alma-herrera",
      name: "Alma Herrera",
      role: "Coautora · Desarrollo organizacional y mejora continua",
      photo: "/assets/img/authors/alma-herrera.webp",
      linkedin: "",
      books: ["fracasa"],
      chapterTitle: "El pentagrama de la consciencia: desarrollando la mentalidad del emprendedor",
      chapterSummary:
        "A través de la metodología El Pentagrama de la Consciencia, te guía a observarte y alinear escucha, observación, conocimiento, metas y comunicación en tu organización o emprendimiento.",
      editionYear: "Autor 2025",
      bio: "Con 28 años de experiencia en la industria manufacturera, lidera proyectos de mejora continua y desarrollo organizacional en PyMEs y multinacionales, implementando sistemas de gestión eficientes y rentables centrados en líderes y colaboradores.",
      fullBio: [
        "Alma cuenta con 28 años de experiencia en la industria manufacturera, impulsada por una inagotable pasión por la mejora continua. Desde sus inicios, cautivada por los procesos de producción, ha dedicado su carrera a fomentar el desarrollo organizacional.",
        "Su trayectoria la ha llevado a liderar proyectos en diversas empresas de distintos ramos, desde pequeñas hasta grandes multinacionales, implementando sistemas de gestión eficientes y estrategias de rentabilidad enfocadas en mejorar la calidad de vida de los líderes y sus colaboradores.",
      ],
    },
    {
      id: "denisse-bray",
      name: "Denisse Bray",
      role: "Coautora · Coach ejecutivo y de vida · Desarrollo humano",
      photo: "/assets/img/authors/denisse-bray.webp",
      linkedin: "",
      books: ["fracasa"],
      chapterTitle: "Desatando la magia interior: cómo desbloquear tu potencial emprendedor",
      chapterSummary:
        "Te ayuda a identificar y romper creencias limitantes, fortalecer tu autoestima y tomar decisiones alineadas con tu propósito mediante un plan de acción consciente.",
      editionYear: "Autor 2025",
      bio: "Licenciada en Relaciones Industriales con Maestría en Alta Dirección e Inteligencia Estratégica y 7 certificaciones en desarrollo humano. Con más de 13 años de trayectoria, ha formado a +200 instructores y guiado a +40 líderes como coach ejecutivo y conferencista.",
      fullBio: [
        "Originaria de Pachuca de Soto, Hidalgo y residente en Guanajuato, es Licenciada en Relaciones Industriales con Maestría en Alta Dirección e Inteligencia Estratégica, y cuenta con 4 certificaciones nacionales y 3 internacionales en desarrollo humano.",
        "Con más de 13 años de trayectoria, ha formado a más de 200 instructores y coordinado proyectos nacionales en desarrollo de talento humano, guiando a más de 40 líderes con resultados de alto impacto. Actualmente se desempeña como coach ejecutivo y de vida, conferencista y tallerista.",
      ],
    },
    {
      id: "fernando-saldana",
      name: "Dr. Fernando Saldaña",
      role: "Coautor · Cirujano general y fundador de REVOCOSALUD",
      photo: "/assets/img/authors/fernando-saldana.webp",
      linkedin: "",
      books: ["fracasa"],
      chapterTitle: "Emprender para sanar: cómo el negocio propio transforma vidas",
      chapterSummary:
        "Presenta el método de cuatro pasos «¡Despierta, Emprende y Destruye Zombis!» para alinear emprendimiento con propósito y bienestar físico, mental y emocional.",
      editionYear: "Autor 2025",
      bio: "Médico especialista en Cirugía General con posgrados en Administración de Instituciones de Salud y Psiconeuroinmunología Clínica, certificado en Psicología de la Alimentación y fundador del movimiento REVOCOSALUD (La Revolución Consciente en Salud).",
      fullBio: [
        "Médico con especialidad en Cirugía General, posgrados en Administración de Instituciones de Salud y Psiconeuroinmunología Clínica, certificado en Psicología de la Alimentación y apasionado de la Medicina de Estilo de Vida.",
        "Fundador del movimiento REVOCOSALUD (La Revolución Consciente en Salud), su misión es elevar el nivel de conciencia para dejar de vivir desde el miedo a enfermar y comenzar a ganar salud desde el propósito y el amor.",
      ],
    },
    {
      id: "sandra-labra",
      name: "Sandra Labra",
      role: "Coautora · CEO financiero, contadora y mentora",
      photo: "/assets/img/authors/sandra-labra.webp",
      linkedin: "",
      books: ["fracasa"],
      chapterTitle: "De madre a emprendedora: cómo equilibrar tu vida y tu negocio",
      chapterSummary:
        "Brinda herramientas prácticas de finanzas familiares y empresariales, límites saludables y paz interior para equilibrar maternidad y negocio sin agotamiento.",
      editionYear: "Autor 2025",
      bio: "CEO financiero y docente afiliada al Colegio de Contadores Públicos de México con más de una década en el ámbito contable y fiscal. Reconocida por Foro Magazine y Woman Style, colabora en medios nacionales como El Economista y mentoriza emprendedores.",
      fullBio: [
        "Profesional con más de una década de experiencia en el ámbito contable y fiscal. Como CEO financiero y docente afiliada al Colegio de Contadores Públicos de México, ha guiado a alumnos a logros sobresalientes como el 2° lugar nacional en las Olimpiadas de Matemáticas.",
        "Reconocida por Foro Magazine y Woman Style, y colaboradora en medios como Real Estate Market & Lifestyle, JUNTO, El Economista y Liderazgo Elite. Madre de gemelos, dedica su tiempo a mentorizar emprendedores en comunidades marginadas.",
      ],
    },
    {
      id: "miguel-villalobos",
      name: "Miguel Villalobos",
      role: "Coautor · Ingeniero, Mentor Coach y VP de ICF",
      photo: "/assets/img/authors/miguel-villalobos.webp",
      linkedin: "",
      books: ["fracasa"],
      chapterTitle: "Resiliencia empresarial: transformando la adversidad en éxito",
      chapterSummary:
        "Comparte su transición de un despido tras 16 años a fundar su propia firma y detalla el método CAPAAS (Centramiento, Actual Situación, Posibilidades, Apoyo, Acción y Solución).",
      editionYear: "Autor 2025",
      bio: "Ingeniero, Mentor Coach y conferencista mexicano fundador de INTELIOS. Ha sido vicepresidente de la International Coaching Federation (ICF) y consejero en COPARMEX Ciudad Juárez, ASQ LMC Juárez y GIRASOLES.",
      fullBio: [
        "Ingeniero, coach y conferencista mexicano comprometido con el desarrollo humano y organizacional. Ha sido miembro del consejo directivo de GIRASOLES, consejero de ASQ LMC Juárez, integrante del consejo de COPARMEX Ciudad Juárez y vicepresidente de la International Coaching Federation (ICF).",
        "Como empresario fundador de INTELIOS y Mentor Coach durante más de 10 años, impulsa el liderazgo, la comunicación y el trabajo en equipo a través del Coaching Organizacional y su método CAPAAS.",
      ],
    },
    {
      id: "anabel-martinez",
      name: "Anabel Martínez",
      role: "Coautora · Ingeniera y especialista en Design Thinking",
      photo: "/assets/img/authors/anabel-martinez.webp",
      linkedin: "",
      books: ["fracasa"],
      chapterTitle: "Pensamiento de diseño: creando soluciones que inspiran",
      chapterSummary:
        "Guía paso a paso por las 5 fases del Design Thinking (Empatizar, Definir, Idear, Prototipar y Probar) para validar ideas rápido antes de invertir tiempo y capital.",
      editionYear: "Autor 2025",
      bio: "Ingeniera nacida en Ciudad de México que combina pensamiento analítico con filosofía humanista. Especialista en Design Thinking, lidera proyectos que transforman retos complejos en soluciones intuitivas y equipos autogestivos.",
      fullBio: [
        "Nacida en la Ciudad de México, su talento analítico y matemático la llevó a la ingeniería, disciplina que hoy combina con una filosofía humanista convencida de que todo espacio puede transformarse con innovación y propósito.",
        "Como especialista en pensamiento de diseño, lidera proyectos que convierten problemas complejos en soluciones intuitivas, impulsando productos de impacto real y equipos autogestivos.",
      ],
    },
    {
      id: "melisa-esposito",
      name: "Melisa Esposito",
      role: "Coautora · Consultora senior en imagen · Fundadora de nonna",
      photo: "/assets/img/authors/melisa-esposito.webp",
      linkedin: "",
      books: ["fracasa"],
      chapterTitle: "La imagen que habla: el mejor secreto de tu negocio",
      chapterSummary:
        "Explora cómo eliminar el ruido visual, dominar el código business casual y convertir tu imagen en una herramienta estratégica de credibilidad y autoridad.",
      editionYear: "Autor 2025",
      bio: "Consultora senior en imagen personal, profesional y política, fundadora de nonna imagen personal y profesora en IMODAE y MODEBILD, integrando salud mental y coherencia visual bajo el lema «Soy lo que hago, hago lo que soy y se nota».",
      fullBio: [
        "Consultora senior en imagen personal, profesional y política, fundadora de nonna imagen personal y profesora en el Instituto de Moda y Empresa IMODAE y el Instituto de Especialidades en Moda, Imagen y Negocios MODEBILD.",
        "Su experiencia en salud mental y consultoría para empresas nacionales e internacionales le permite alinear identidad, marca personal y coherencia visual bajo su lema: «Soy lo que hago, hago lo que soy y se nota».",
      ],
    },
    {
      id: "angelica-carosilva",
      name: "Angélica Carosilva",
      role: "Coautora · Estratega de marca y neuromarketing",
      photo: "/assets/img/authors/angelica-carosilva.webp",
      linkedin: "",
      website: "https://www.despegueproject.com",
      books: ["fracasa"],
      chapterTitle: "La ciencia de la marca: cómo crear una marca memorable",
      chapterSummary:
        "Demuestra que «todos vendemos, todo el tiempo» y explica cómo construir una marca memorable con identidad, segmentación y un embudo centrado en la experiencia del cliente.",
      editionYear: "Autor 2025",
      bio: "Especialista en marketing digital, creación de marca y neuromarketing. Impulsora de Despegue Project, ayuda a empresas y emprendedores a construir comunicación asertiva y embudos de venta enfocados en objetivos medibles.",
      fullBio: [
        "Apasionada del diseño y creación de marcas de impacto, especializada en marketing digital y neuromarketing. Ayuda a empresas y emprendedores a construir comunicación asertiva, entender a sus clientes y diseñar embudos de venta efectivos.",
        "Madre de dos pequeños e impulsora de Despegue Project, combina estrategia de marca con proyectos de agendas interactivas enfocadas en el cumplimiento de metas y el autoconocimiento.",
      ],
    },
    {
      id: "eduardo-osorio",
      name: "Eduardo Osorio",
      role: "Coautor · Psicólogo, Master Speaker y artista multidisciplinario",
      photo: "/assets/img/authors/eduardo-osorio.webp",
      linkedin: "",
      books: ["fracasa"],
      chapterTitle: "El miedo de perderlo todo: cómo usarlo para alcanzar el éxito",
      chapterSummary:
        "Comparte una metodología práctica de 7 pasos («Vive Intensamente») para transformar heridas emocionales, creencias limitantes y miedo al fracaso en claridad y acción.",
      editionYear: "Autor 2025",
      bio: "Psicólogo, Master Speaker internacional y artista multidisciplinario certificado en hipnosis clínica y danza profesional. Creador del pódcast «IntensaMENTE», ha llevado su método a escenarios de 15 países.",
      fullBio: [
        "Psicólogo, speaker internacional y artista multidisciplinario cuya carrera fusiona ciencia y arte. Cuenta con certificaciones en hipnosis clínica, liderazgo comunicacional (Master Speaker) y danza profesional como coreógrafo de ritmos latinos.",
        "Con su método validado en escenarios de 15 países y su pódcast «IntensaMENTE», enseña a reconvertir emociones negativas —ira, culpas, miedos e inseguridades— en combustible de felicidad y éxito profesional.",
      ],
    },
  ] satisfies Coauthor[] as Coauthor[],

  catalog: [
    {
      id: "100-mujeres-cambiando-el-mundo",
      title: "100 Mujeres Cambiando el Mundo",
      category: "proximos",
      categoryLabel: "Próximo lanzamiento",
      price: 0,
      priceLabel: "Próximo lanzamiento",
      cover: "/assets/img/covers/100-mujeres.webp",
      badge: "Próximo lanzamiento",
      author: "100 Coautoras · Mentes Maestras",
      internalRoute: "/100-mujeres",
      externalUrl:
        "https://assets.zyrosite.com/AMqxN9pKkpSwr7xD/100-mujeres---mentes-maestras-YD0vKr7O8VcrGX9p.pdf",
      externalLabel: "Descargar ficha PDF",
      summary:
        "El método para vivir sin miedo. Obra colaborativa insignia en alianza con Chingonas y Poderosas diseñada para reunir 100 historias reales de liderazgo y transformación.",
      highlights: [
        "En alianza con Chingonas y Poderosas.",
        "Convocatoria abierta para coautoras líderes, empresarias y mentoras.",
        "Ficha técnica en PDF y postulación en línea disponibles.",
      ],
    },
    {
      id: "renuncia",
      title: "Renuncia, Somos Recursos Humanos",
      category: "libros",
      categoryLabel: "Libro publicado",
      price: 297,
      priceLabel: "$297 MXN",
      cover: "/assets/img/covers/renuncia.webp",
      badge: "Publicado en Amazon",
      author: "10 Coautores · Mentes Maestras",
      internalRoute: "/renuncia",
      externalUrl: "https://a.co/d/c2id7Mp",
      externalLabel: "Ver en Amazon",
      summary:
        "Escrito por 10 especialistas en gestión del talento, revela aciertos, errores reales y confesiones detrás de las puertas de Recursos Humanos.",
      highlights: [
        "10 perspectivas prácticas de líderes en industria automotriz, manufactura y consultoría.",
        "Enfoque humano que va más allá de reglamentos y procesos burocráticos.",
        "Disponible en versión impresa en Amazon y bajo pedido directo con la editorial.",
      ],
    },
    {
      id: "fracasa",
      title: "¡Fracasa! Porque el éxito comienza con un tropiezo",
      category: "libros",
      categoryLabel: "Libro publicado",
      price: 407,
      priceLabel: "$407 MXN",
      cover: "/assets/img/covers/fracasa.webp",
      badge: "Destacado",
      author: "10 Coautores · Mentes Maestras Editorial",
      internalRoute: "/fracasa",
      summary:
        "¿Qué pasaría si el tropiezo no fuera el final, sino el inicio? Una invitación honesta a convertir los errores en aprendizaje estratégico y autoridad real.",
      highlights: [
        "Diez coautores compartiendo fracasos reales, metodologías de resiliencia y negocios.",
        "Marco práctico desde mentalidad, Design Thinking e imagen hasta MVP y marca.",
        "Edición impresa de 291 páginas bajo el sello Mentes Maestras Editorial.",
      ],
    },
    {
      id: "el-ultimo-fracaso",
      title: "El Último Fracaso",
      category: "libros",
      categoryLabel: "Libro publicado",
      price: 0,
      priceLabel: "Consultar edición",
      cover: "/assets/img/covers/el-ultimo-fracaso.webp",
      badge: "Obra destacada",
      author: "Humberto Carosilva",
      summary:
        "Fracasos, secretos, hacks y lo mejor: 50 prompts para emprender tu imperio. Fracasar ya no es opción.",
      highlights: [
        "Escrito por Humberto Carosilva bajo el Sello Mentes Maestras.",
        "Incluye 50 prompts y aprendizajes aplicados para emprender.",
        "Solicita tu ejemplar directamente con nuestro equipo editorial.",
      ],
    },
    {
      id: "el-libro-negro-del-trading",
      title: "El libro negro del Trading",
      category: "trading",
      categoryLabel: "Trading",
      price: 697,
      priceLabel: "$697 MXN",
      cover: "/assets/img/covers/el-libro-negro-del-trading.webp",
      badge: "Guía completa",
      author: "Humberto Carosilva",
      summary:
        "Aprende a ganar donde otros pierden: conceptos fundamentales explicados con claridad para operar mercados financieros con criterio sólido.",
      highlights: [
        "Fundamentos del mercado y lectura de gráficos sin tecnicismos innecesarios.",
        "Principios de gestión de riesgo y psicología operativa.",
        "Ideal para quienes buscan una base ordenada antes de operar capital.",
      ],
    },
    {
      id: "codigo-cien",
      title: "Código Cien",
      category: "gratuitos",
      categoryLabel: "Libro gratuito",
      price: 0,
      priceLabel: "Gratuito",
      isFree: true,
      cover: "/assets/img/covers/codigo-cien.webp",
      badge: "Gratuito",
      author: "Mentes Maestras Editorial",
      externalUrl: "/assets/docs/codigo-cien.pdf",
      externalLabel: "Descargar guía gratuita PDF",
      summary:
        "Un vendedor 24/7: el sistema para atraer clientes de alto ticket con un libro colaborativo que trabaja para ti.",
      highlights: [
        "Enfoque estratégico en atracción de clientes de alto ticket.",
        "Integración de libro colaborativo como activo comercial continuo.",
        "Edición digital gratuita disponible con Mentes Maestras Editorial.",
      ],
    },
    {
      id: "despues-del-fracaso",
      title: "Después del Fracaso",
      category: "proximos",
      categoryLabel: "Próximo lanzamiento",
      price: 0,
      priceLabel: "Próximamente",
      cover: "/assets/img/covers/despues-del-fracaso.webp",
      badge: "Próximamente",
      author: "Humberto Carosilva",
      summary:
        "Emprendí 20 negocios con IA. Lecciones directas sobre creación de negocios e inteligencia artificial aplicada.",
      highlights: [
        "Escrito por Humberto Carosilva.",
        "Experiencias prácticas emprendiendo 20 proyectos apoyados con IA.",
        "Consulta disponibilidad de preventa o lanzamiento por WhatsApp.",
      ],
    },
    {
      id: "revolucion-mental",
      title: "Revolución Mental",
      category: "proximos",
      categoryLabel: "Próximo lanzamiento",
      price: 0,
      priceLabel: "Próximamente",
      cover: "/assets/img/covers/revolucion-mental.webp",
      badge: "Próximamente",
      author: "Nadia Gómez-Fuentes",
      summary:
        "Rompe barreras y detona tu potencial con herramientas poderosas de PNL, neurociencia y física cuántica.",
      highlights: [
        "Obra de Nadia Gómez-Fuentes.",
        "Enfoque práctico en mentalidad, PNL y neurociencia aplicada.",
        "Próximo lanzamiento de Mentes Maestras Editorial.",
      ],
    },
    {
      id: "hackea-tu-cuerpo",
      title: "Hackea tu Cuerpo",
      category: "proximos",
      categoryLabel: "Próximo lanzamiento",
      price: 0,
      priceLabel: "Próximamente",
      cover: "/assets/img/covers/hackea-tu-cuerpo.webp",
      badge: "Próximamente",
      author: "Bleidy Yuray",
      summary:
        "Método Metamorfosis: activa tu energía, libera toxinas, reduce medidas y rejuvenece tu vida.",
      highlights: [
        "Obra de Bleidy Yuray bajo el Método Metamorfosis.",
        "Orientada a bienestar integral y transformación corporal.",
        "Próximo lanzamiento de Mentes Maestras Editorial.",
      ],
    },
    {
      id: "es-hora-de-empezar",
      title: "Es Hora de Empezar",
      category: "gratuitos",
      categoryLabel: "Libro gratuito",
      price: 0,
      priceLabel: "Gratuito",
      isFree: true,
      cover: "/assets/img/covers/es-hora-de-empezar.webp",
      badge: "Gratuito",
      author: "Humberto Carosilva",
      summary:
        "Rompe tus miedos, encuentra tu rumbo y atrévete a construir tu mejor versión.",
      highlights: [
        "Escrito por Humberto Carosilva.",
        "Invitación directa a superar el bloqueo inicial y pasar a la acción.",
        "Disponible de forma gratuita al solicitarlo con nuestro equipo editorial.",
      ],
    },
    {
      id: "prompt-and-play",
      title: "Prompt & Play",
      category: "proximos",
      categoryLabel: "Próximo lanzamiento",
      price: 0,
      priceLabel: "Próximamente",
      cover: "/assets/img/covers/prompt-and-play.webp",
      badge: "Próximamente",
      author: "Humberto Carosilva",
      summary:
        "Cómo transformar cualquier producto en un anuncio de cine usando un solo comando.",
      highlights: [
        "Escrito por Humberto Carosilva.",
        "Producción creativa publicitaria asistida por IA en un flujo directo.",
        "Próximo lanzamiento de Mentes Maestras Editorial.",
      ],
    },
    {
      id: "amigas-por-siempre",
      title: "Amigas por Siempre",
      category: "kids",
      categoryLabel: "Mentes Maestras Kids",
      price: 0,
      priceLabel: "Edición Kids",
      cover: "/assets/img/covers/amigas-por-siempre.webp",
      badge: "Mentes Maestras Kids",
      author: "Mentes Maestras Kids",
      summary:
        "Del Mundo de Bumsy. Historia infantil ilustrada de nuestra división editorial Mentes Maestras Kids.",
      highlights: [
        "Pertenece a la colección Del Mundo de Bumsy.",
        "Edición ilustrada del sello Mentes Maestras Kids.",
        "Consulta ejemplares y disponibilidad por WhatsApp.",
      ],
    },
    {
      id: "diario-bumsy-azul",
      title: "Mi Diario de Aventuras — Edición Azul",
      category: "kids",
      categoryLabel: "Mentes Maestras Kids",
      price: 0,
      priceLabel: "Edición Kids",
      cover: "/assets/img/covers/diario-bumsy-azul.webp",
      badge: "Mentes Maestras Kids",
      author: "Mentes Maestras Kids",
      summary:
        "Diario de aventuras infantil personalizable de la colección Mentes Maestras Kids.",
      highlights: [
        "Incluye espacio en portada para personalizar el nombre del niño o niña.",
        "Parte del universo editorial Mentes Maestras Kids.",
        "Consulta pedidos por WhatsApp.",
      ],
    },
    {
      id: "diario-bumsy-rosa",
      title: "Mi Diario de Aventuras — Edición Rosa",
      category: "kids",
      categoryLabel: "Mentes Maestras Kids",
      price: 0,
      priceLabel: "Edición Kids",
      cover: "/assets/img/covers/diario-bumsy-rosa.webp",
      badge: "Mentes Maestras Kids",
      author: "Mentes Maestras Kids",
      summary:
        "Diario de aventuras infantil personalizable (edición rosa) de Mentes Maestras Kids.",
      highlights: [
        "Incluye espacio en portada para personalizar el nombre del niño o niña.",
        "Parte del universo editorial Mentes Maestras Kids.",
        "Consulta pedidos por WhatsApp.",
      ],
    },
    {
      id: "crea-un-mvp",
      title: "Crea un MVP de campeonato en 5 semanas",
      category: "negocios",
      categoryLabel: "Negocios y marca",
      price: 297,
      priceLabel: "$297 MXN",
      cover: "/assets/img/book-mvp.jpg",
      badge: "Emprendimiento",
      summary:
        "Hoja de ruta práctica para validar una idea de negocio y construir un Producto Mínimo Viable en cinco semanas sin desperdiciar recursos.",
      highlights: [
        "Cómo identificar el problema real que tu producto o servicio resuelve.",
        "Plan semanal de validación rápida con clientes reales.",
        "Criterios para iterar antes de invertir a gran escala.",
      ],
    },
    {
      id: "emprende-chingon",
      title: "Guía para tu negocio: Emprende Chingón",
      category: "negocios",
      categoryLabel: "Negocios y marca",
      price: 297,
      priceLabel: "$297 MXN",
      cover: "/assets/img/book-emprende.jpg",
      badge: "Guía práctica",
      summary:
        "Manual directo para pasar de la idea a la acción, estructurar tu modelo de negocio desde cero y sostener el crecimiento comercial.",
      highlights: [
        "Estructura paso a paso para arrancar sin improvisación.",
        "Definición de propuesta de valor, oferta y primeros clientes.",
        "Mentalidad práctica orientada a resultados.",
      ],
    },
    {
      id: "domina-linkedin",
      title: "Domina LinkedIn",
      category: "negocios",
      categoryLabel: "Negocios y marca",
      price: 197,
      priceLabel: "$197 MXN",
      cover: "/assets/img/book-linkedin.jpg",
      badge: "Marca personal",
      summary:
        "Estrategia para convertir tu perfil profesional en un imán de oportunidades, visibilidad y autoridad dentro de tu industria.",
      highlights: [
        "Optimización integral de titular, extracto y posicionamiento.",
        "Sistema editorial para publicar contenido que atrae clientes.",
        "Construcción orgánica de red con tomadores de decisión.",
      ],
    },
    {
      id: "smart-trading-journal",
      title: "Smart Trading Journal",
      category: "trading",
      categoryLabel: "Trading",
      price: 127,
      priceLabel: "$127 MXN",
      cover: "/assets/img/book-journal.jpg",
      badge: "Herramienta",
      summary:
        "Bitácora estructurada para planificar antes de operar, registrar tus entradas y medir con disciplina el progreso de tu estrategia.",
      highlights: [
        "Plantillas de análisis previo, gestión emocional y cierre de sesión.",
        "Métricas claras para detectar patrones ganadores y errores repetidos.",
        "Diseñada para fortalecer la consistencia operativa.",
      ],
    },
    {
      id: "cliente-ideal",
      title: "Encuentra a tu cliente ideal",
      category: "negocios",
      categoryLabel: "Negocios y marca",
      price: 87,
      priceLabel: "$87 MXN",
      cover: "/assets/img/book-cliente.jpg",
      badge: "Estrategia",
      summary:
        "Metodología directa para definir con precisión quién necesita tu solución, qué objeciones tiene y cómo conectar con mensajes relevantes.",
      highlights: [
        "Mapa práctico de dolores, deseos y motivadores de compra.",
        "Alineación entre contenido, libro y oferta comercial.",
        "Estrategias de acercamiento sin sonar invasivo.",
      ],
    },
    {
      id: "checklist-trader",
      title: "Checklist diaria del Trader",
      category: "trading",
      categoryLabel: "Trading",
      price: 77,
      priceLabel: "$77 MXN",
      cover: "/assets/img/book-checklist.jpg",
      badge: "Protocolo",
      summary:
        "Lista de verificación diaria para mantener enfoque, revisar el contexto de mercado y seguir tu plan operativo paso a paso.",
      highlights: [
        "Protocolo previo a la apertura de sesión.",
        "Control de riesgo máximo y validación de señales.",
        "Formato ágil para consulta cotidiana.",
      ],
    },
    {
      id: "domina-networking",
      title: "Domina el Networking",
      category: "negocios",
      categoryLabel: "Negocios y marca",
      price: 57,
      priceLabel: "$57 MXN",
      cover: "/assets/img/book-networking.jpg",
      badge: "Relaciones",
      summary:
        "Guía práctica para construir relaciones profesionales genuinas y diseñar un elevator pitch memorable que abra puertas de negocio.",
      highlights: [
        "Estructura de presentación breve que despierta interés inmediato.",
        "Cómo aportar valor antes de pedir una oportunidad.",
        "Seguimiento efectivo después de eventos o reuniones.",
      ],
    },
    {
      id: "glosario-trading",
      title: "Glosario Trading",
      category: "trading",
      categoryLabel: "Trading",
      price: 23,
      priceLabel: "$23 MXN",
      cover: "/assets/img/book-glosario.jpg",
      badge: "Referencia",
      summary:
        "Diccionario práctico de términos financieros y operativos explicado desde lo elemental hasta conceptos avanzados.",
      highlights: [
        "Definiciones claras de acciones, divisas, liquidez, apalancamiento y órdenes.",
        "Ejemplos comprensibles para quienes inician su formación.",
        "Consulta rápida al leer análisis o reportes de mercado.",
      ],
    },
  ] as CatalogBook[],

  guides: [
    {
      id: "marca-personal-autor",
      title: "La importancia de la Marca Personal de un autor de libros",
      readTime: "4 min de lectura",
      tag: "Marca Personal",
      excerpt:
        "Por qué tu libro y tu identidad profesional funcionan juntos para convertirte en figura de autoridad dentro de tu sector.",
      sections: [
        {
          heading: "¿Cómo posicionarte como autor en el mercado?",
          paragraphs: [
            "Uno de los desafíos más importantes para cualquier escritor o especialista es lograr que sus obras sean visibles y conecten con el público indicado. Todos deseamos emocionar y aportar valor a nuestros lectores, pero antes de enamorar con el libro, primero debemos construir confianza con quienes nos descubren.",
            "Se trata de preparar el terreno para que tu audiencia te reconozca como una figura de autoridad con una temática clara y de calidad en tu industria. Eso se logra al volverte reconocible y coherente mediante el diseño consciente de tu marca personal.",
          ],
        },
        {
          heading: "Pasar de escribir a construir un activo de autoridad",
          paragraphs: [
            "Diseñar tu marca personal implica profesionalizar tu actividad como autor y entender que tu experiencia y tus libros forman un ecosistema coherente. No se trata de venderte sin fondo, sino de comunicar el valor real de lo que sabes hacer y de la transformación que ofreces.",
            "La clave está en generar impacto sostenido con esfuerzo, constancia y coherencia. Nadie puede recomendarte ni invitarte a liderar conversaciones si no conoce tu propuesta.",
          ],
        },
        {
          heading: "¿Qué es la Marca Personal y qué es el Branding de Autor?",
          paragraphs: [
            "Tu marca personal es la huella que dejas en la mente de los demás: los valores, conocimientos y habilidades que asocian contigo. El branding es el proceso deliberado de identificar, comunicar y posicionar ese elemento diferenciador para volverte relevante en el mercado editorial.",
          ],
        },
        {
          heading: "Seis elementos que configuran tu Marca de Autor",
          list: [
            "Autodefinición y propósito: identificar qué te mueve y qué palancas respaldan tu proyecto.",
            "Fotografía profesional: contar con una imagen sólida que te haga reconocible en medios y eventos.",
            "Identidad gráfica y logotipo: reforzar visualmente el sello que acompaña tu obra.",
            "Paleta cromática coherente: transmitir sensibilidad e identidad en cada punto de contacto.",
            "Contenidos definitivos: una biografía bien trabajada (storytelling), tus motores y tus temas centrales.",
            "Actividad continua: conferencias, talleres, formaciones, pódcasts y publicaciones.",
          ],
        },
        {
          heading: "El resultado de la coherencia",
          paragraphs: [
            "Cuando tu imagen, tus contenidos y tu libro apuntan en la misma dirección, ganas visibilidad, credibilidad profesional y nuevos clientes o lectores que llegan convencidos de trabajar contigo.",
          ],
        },
      ],
    },
    {
      id: "como-empezar-a-escribir",
      title: "Cómo empezar a escribir un libro: pasos y consejos para principiantes",
      readTime: "3 min de lectura",
      tag: "Escritura",
      excerpt:
        "Guía práctica para superar la hoja en blanco, estructurar tus capítulos y avanzar desde el primer borrador hasta la publicación.",
      sections: [
        {
          heading: "Superar el bloqueo inicial",
          paragraphs: [
            "Si alguna vez te preguntaste cómo empezar a escribir un libro o dejaste un borrador a la mitad, seguramente te enfrentaste a obstáculos comunes: falta de estructura, dudas sobre tu estilo o temor a no estar a la altura. La escritura es una habilidad que se fortalece con método, lectura y constancia.",
          ],
        },
        {
          heading: "El componente psicológico",
          paragraphs: [
            "Escribir una obra tiene días de mucha fluidez y días de desmotivación. Recordar que todos los autores comienzan desde cero te permite sostener el ritmo sin exigirte perfección desde el primer párrafo.",
          ],
        },
        {
          heading: "Pasos para escribir un libro aunque no seas escritor profesional",
          list: [
            "Define con claridad la idea central, el mensaje o la trama y a quién le hablas.",
            "Diseña un índice o plan por capítulos con un resumen breve de cada uno.",
            "Escribe el primer borrador sin detenerte a corregir cada frase; prioriza avanzar.",
            "Edita y pule la coherencia, el ritmo y la claridad del texto.",
            "Pide retroalimentación a lectores de prueba para detectar vacíos o partes confusas.",
            "Evalúa tus opciones de publicación: editorial tradicional, coedición profesional o autopublicación acompañada.",
          ],
        },
        {
          heading: "Qué evitar al comenzar",
          list: [
            "Arrancar sin un mapa claro del tema o los personajes principales.",
            "Obsesionarte con la perfección durante el primer borrador.",
            "Comparar tu proceso inicial con la obra publicada de otros autores.",
            "Conformarte con el primer borrador sin someterlo a revisión profesional.",
          ],
        },
      ],
    },
    {
      id: "publicar-con-exito",
      title: "¿Cómo publicar un libro con éxito? 10 pasos clave",
      readTime: "7 min de lectura",
      tag: "Publicación",
      excerpt:
        "Por qué escribir es solo el punto de partida y qué pasos profesionales convierten un manuscrito en un libro competitivo.",
      sections: [
        {
          heading: "Superar la trampa de hacerlo todo sin apoyo",
          paragraphs: [
            "Muchos autores creen que terminar el manuscrito y subirlo por su cuenta a una plataforma basta para vender y posicionarse. Sin embargo, publicar sin corrección, maquetación ni diseño de portada profesional proyecta una imagen amateur que juega en contra de tu reputación.",
          ],
        },
        {
          heading: "Los pilares de una publicación profesional",
          list: [
            "Corrección ortotipográfica y de estilo para respetar tu voz y elevar su claridad.",
            "Informe de lectura, maquetación interior y diseño de portada profesional.",
            "Página web o espacio digital propio optimizado para tu temática.",
            "Presencia constante en redes profesionales y plataformas donde esté tu lector.",
            "Publicidad digital segmentada en buscadores y redes sociales.",
            "Un canal principal de contenidos (blog, pódcast o video semanal) que construya comunidad.",
            "Medios tradicionales, prensa y recomendaciones boca a boca.",
            "Alianzas con referentes, comunidades y medios especializados.",
          ],
        },
        {
          heading: "Preparar tu obra para las oportunidades",
          paragraphs: [
            "La visibilidad también premia a quien ya tiene un libro sólido publicado cuando surge una tendencia o una oportunidad de conversación en su industria. Construir la obra con criterio editorial te prepara para capitalizar ese momento.",
          ],
        },
      ],
    },
  ] satisfies GuideArticle[],

  quiz: {
    steps: [
      {
        id: "goal",
        question: "¿Qué quieres lograr principalmente con tu libro?",
        subtitle: "Elige el objetivo que más pesa hoy en tu estrategia profesional.",
        options: [
          {
            value: "autoridad",
            title: "Posicionar mi marca personal como referente",
            desc: "Quiero que mi libro respalde conferencias, consultoría o servicios de alto valor.",
          },
          {
            value: "coautoria",
            title: "Visibilidad rápida en una obra colectiva",
            desc: "Quiero ser coautor junto a otros líderes y validar mi presencia editorial pronto.",
          },
          {
            value: "legado",
            title: "Compartir mi historia o metodología propia",
            desc: "Deseo dejar un legado escrito completo que inspire y eduque a mi audiencia.",
          },
          {
            value: "comercial",
            title: "Captar clientes y abrir nuevas oportunidades",
            desc: "Busco usar el libro como carta de presentación ante empresas o tomadores de decisión.",
          },
        ],
      },
      {
        id: "stage",
        question: "¿En qué punto se encuentra tu libro hoy?",
        subtitle: "No necesitas tener páginas escritas para comenzar con buen rumbo.",
        options: [
          {
            value: "idea",
            title: "Solo tengo la idea y mi experiencia",
            desc: "Necesito estructura, claridad de tema y acompañamiento desde cero.",
          },
          {
            value: "indice",
            title: "Tengo notas, bocetos o un índice inicial",
            desc: "Ya sé de qué hablar, pero me cuesta darle orden y ritmo editorial.",
          },
          {
            value: "borrador",
            title: "Tengo un borrador avanzado o terminado",
            desc: "Necesito informe de lectura, corrección, diseño, maquetación y lanzamiento.",
          },
          {
            value: "capitulo",
            title: "Prefiero empezar escribiendo un capítulo",
            desc: "Me interesa aportar un capítulo sólido dentro de un libro colaborativo.",
          },
        ],
      },
      {
        id: "focus",
        question: "¿Cuál es tu área principal de experiencia?",
        subtitle: "Nos ayuda a sugerirte el sello o colección colaborativa más afín.",
        options: [
          {
            value: "liderazgo-mujeres",
            title: "Liderazgo femenino e impacto",
            desc: "Historias de transformación, mentoría, empoderamiento y liderazgo.",
          },
          {
            value: "negocios",
            title: "Emprendimiento, negocios o marca",
            desc: "Estrategia empresarial, ventas, innovación o desarrollo de proyectos.",
          },
          {
            value: "rh",
            title: "Recursos Humanos y empleabilidad",
            desc: "Capital humano, cultura organizacional, liderazgo de equipos y carrera.",
          },
          {
            value: "finanzas-otro",
            title: "Finanzas, desarrollo humano u otro tema",
            desc: "Educación financiera, coaching, salud, tecnología o ficción/no ficción propia.",
          },
        ],
      },
      {
        id: "timeline",
        question: "¿En cuánto tiempo te gustaría ver tu nombre publicado?",
        subtitle: "Ajustamos el acompañamiento a tu disponibilidad real.",
        options: [
          {
            value: "pronto",
            title: "Lo antes posible (formato ágil)",
            desc: "Busco entrar en una próxima edición colaborativa con fechas definidas.",
          },
          {
            value: "trimestre",
            title: "En 3 a 6 meses con mi libro propio",
            desc: "Puedo dedicar tiempo semanal con mentoría editorial y equipo técnico.",
          },
          {
            value: "explorando",
            title: "Estoy evaluando opciones y presupuesto",
            desc: "Quiero conocer rutas, fichas técnicas y cómo funciona el proceso.",
          },
        ],
      },
    ] satisfies QuizStep[],

    evaluate(answers: QuizAnswers): QuizRecommendation {
      const wantsCollab =
        answers.goal === "coautoria" ||
        answers.stage === "capitulo" ||
        answers.timeline === "pronto";

      const hasDraft = answers.stage === "borrador";

      const collectionMap: Record<string, { name: string; id: string }> = {
        "liderazgo-mujeres": {
          name: "100 Mujeres Cambiando el Mundo / Inspirando Mujeres",
          id: "100-mujeres",
        },
        negocios: {
          name: "Líderes Emprende Chingón / Emprendimiento",
          id: "lideres-ec",
        },
        rh: {
          name: "Recursos Humanos / Empleabilidad",
          id: "recursos-humanos",
        },
        "finanzas-otro": {
          name: "Finanzas o proyecto editorial a medida",
          id: "finanzas",
        },
      };

      const suggestedCol = collectionMap[answers.focus] || collectionMap.negocios;

      if (wantsCollab && !hasDraft) {
        return {
          routeId: "coautoria",
          badge: "Ruta recomendada · Coautoría Estratégica",
          title: "Coautoría en Libro Colaborativo + Posicionamiento",
          summary:
            "Tu perfil encaja idealmente en un libro colaborativo: publicas un capítulo de alto impacto sin cargar solo con toda la producción, compartes difusión con otros líderes y validas tu autoridad en menos tiempo.",
          suggestedCollection: suggestedCol.name,
          suggestedBookId: suggestedCol.id,
          steps: [
            "Elige la colección alineada a tu audiencia y revisa su ficha técnica en PDF.",
            "Define tu tema central de capítulo con asesoría de Mentes Maestras.",
            "Completa redacción y revisión editorial para integrarte al lanzamiento conjunto.",
          ],
          primaryActionText: "Quiero postularme por WhatsApp",
          secondaryUrl:
            suggestedCol.id === "100-mujeres"
              ? "/100-mujeres"
              : "/se-autor#postulacion-coautor",
          secondaryLabel:
            suggestedCol.id === "100-mujeres"
              ? "Ver convocatoria de 100 Mujeres"
              : "Postularme en el formulario web",
        };
      }

      if (hasDraft) {
        return {
          routeId: "sello-integral",
          badge: "Ruta recomendada · Sello Editorial Integral",
          title: "Edición Profesional, Portada y Lanzamiento de Autor",
          summary:
            "Ya diste el paso más difícil: escribir. Ahora necesitas elevar tu manuscrito con informe de lectura, corrección ortotipográfica y de estilo, maquetación profesional y estrategia de marca personal para que tu libro venda y te posicione.",
          suggestedCollection: "Sello Editorial Mentes Maestras",
          suggestedBookId: null,
          steps: [
            "Revisión editorial e informe de lectura para pulir estructura y fuerza narrativa.",
            "Corrección de estilo, maquetación interior y diseño de portada competitiva.",
            "Plan de publicación, distribución y posicionamiento como figura de autoridad.",
          ],
          primaryActionText: "Evaluar mi manuscrito por WhatsApp",
          secondaryUrl: "/sello-editorial#perfil-autor-sello",
          secondaryLabel: "Completar perfilamiento en el sitio",
        };
      }

      return {
        routeId: "incubacion",
        badge: "Ruta recomendada · Marca Personal + Libro desde Cero",
        title: "Acompañamiento Editorial de Marca Personal",
        summary:
          "Partir de tu experiencia sin un borrador previo es la mejor oportunidad para diseñar un libro pensado desde el día uno como activo de marca personal, alineado a tu cliente ideal y a tus objetivos de negocio.",
        suggestedCollection: suggestedCol.name,
        suggestedBookId: suggestedCol.id,
        steps: [
          "Sesión de arquitectura del libro: promesa central, lector ideal e índice por capítulos.",
          "Acompañamiento de escritura con herramientas como nuestra Taxonomía de Bloom para Escritores.",
          "Producción editorial completa y lanzamiento enfocado en autoridad y clientes.",
        ],
        primaryActionText: "Diseñar mi ruta de libro por WhatsApp",
        secondaryUrl: "/contacto#canales-y-formularios",
        secondaryLabel: "Completar perfil de futuro autor",
      };
    },
  },

  selloPhases: [
    {
      id: "fase-1",
      code: "01",
      title: "Arquitectura de Marca Personal y Promesa",
      duration: "Semanas 1 – 2",
      summary:
        "Definimos el posicionamiento estratégico del libro para que no sea solo una obra aislada, sino la pieza central de tu autoridad y oferta profesional.",
      deliverables: [
        "Mapa de lector ideal, dolores clave y tesis diferenciadora del autor.",
        "Índice maestro por capítulos con arco narrativo y objetivo comercial.",
        "Alineación entre el mensaje del libro y tu oferta de servicios o conferencias.",
      ],
    },
    {
      id: "fase-2",
      code: "02",
      title: "Escritura Guiada y Desbloqueo Creativo",
      duration: "Semanas 3 – 8",
      summary:
        "Acompañamiento metódico con herramientas prácticas (incluyendo La Taxonomía de Bloom para Escritores) para completar el primer borrador sin estancamientos.",
      deliverables: [
        "10 sesiones grupales de avance metodológico y 3 sesiones individuales (1 a 1).",
        "Cronograma realista de avance por capítulos y retroalimentación continua.",
        "Acceso a guías y talleres en video exclusivos para autores del sello.",
        "Revisión temprana de tono para preservar tu voz auténtica.",
      ],
    },
    {
      id: "fase-3",
      code: "03",
      title: "Informe de Lectura y Corrección Profesional",
      duration: "Semanas 9 – 11",
      summary:
        "Valoración objetiva de ritmo, claridad y estructura acompañada de corrección ortotipográfica y de estilo de nivel editorial.",
      deliverables: [
        "Informe de lectura con fortalezas, oportunidades de mejora y coherencia interna.",
        "Corrección ortotipográfica (puntuación, acentuación, normativa) y de estilo.",
        "Texto pulido y listo para entrar a diseño editorial.",
      ],
    },
    {
      id: "fase-4",
      code: "04",
      title: "Maquetación Interior y Diseño de Portada",
      duration: "Semanas 12 – 14",
      summary:
        "Convertimos el manuscrito en un objeto editorial competitivo tanto en papel como en formato digital.",
      deliverables: [
        "Diseño de portada de alto impacto pensada para Amazon y librerías.",
        "Maquetación profesional de interiores con jerarquía tipográfica limpia.",
        "Archivos finales revisados para impresión bajo demanda y edición digital.",
      ],
    },
    {
      id: "fase-5",
      code: "05",
      title: "Publicación, Amazon y Difusión de Autor",
      duration: "Semanas 15 – 16",
      summary:
        "Plan de lanzamiento diseñado para activar tu marca personal, abrir conversaciones con medios y convertir lectores en oportunidades.",
      deliverables: [
        "Registro ISBN oficial, 1 ejemplar físico de autor y precio preferencial mucho más económico para lotes adicionales.",
        "Publicación en Amazon y gestión de ficha de producto optimizada.",
        "Hoja de ruta de lanzamiento en LinkedIn, medios, pódcasts y presentaciones.",
        "Acompañamiento para posicionar el título como carta de presentación profesional.",
      ],
    },
  ] satisfies SelloPhase[],

  faqs: [
    {
      q: "¿Necesito tener un libro escrito para empezar a trabajar con Mentes Maestras Editorial?",
      a: "No. Puedes comenzar desde una idea o desde tu experiencia profesional mediante nuestra ruta de acompañamiento desde cero, o bien iniciar con un capítulo dentro de uno de nuestros 7 libros colaborativos.",
    },
    {
      q: "¿Cuál es la diferencia entre publicar un libro individual y ser coautor?",
      a: "El libro individual desarrolla toda tu metodología y voz en un volumen propio bajo el Sello Editorial. En la coautoría redactas un capítulo sólido dentro de una obra temática compartida con otros líderes, acelerando tiempos, inversión y alcance conjunto.",
    },
    {
      q: "¿Cómo ayuda realmente un libro a mi marca personal y a mis ventas?",
      a: "Un libro te separa de la competencia en redes sociales, eleva tu credibilidad como figura de autoridad ante clientes corporativos y organizadores de eventos, y funciona como filtro de confianza antes de una reunión comercial.",
    },
    {
      q: "¿Los libros publicados pueden adquirirse en Amazon?",
      a: "Sí. Obras bajo nuestro sello como 'Renuncia, Somos Recursos Humanos' cuentan con distribución en Amazon además de presencia en el catálogo directo de la editorial.",
    },
    {
      q: "¿El libro cuenta con registro ISBN, cuántos ejemplares recibo, cuántas sesiones incluye y cuál es la extensión?",
      a: "Sí, cada obra publicada bajo nuestro sello se registra con ISBN oficial. Tu participación incluye 1 ejemplar físico de autor y acceso a un precio preferencial de autor mucho más económico para adquirir ejemplares adicionales para conferencias, clientes o eventos. El acompañamiento incluye 10 sesiones grupales y 3 sesiones individuales (1 a 1). La extensión en palabras y páginas depende del número de autores en la edición, abarcando desde 2,000 hasta 20,000 palabras.",
    },
    {
      q: "¿Cómo funcionan los anticipos y la política de reembolso?",
      a: "Desde la primera sesión informativa y de forma permanente en nuestra web se establece que no existe posibilidad de reembolso total ni parcial una vez confirmado tu programa o coautoría, debido al acceso inmediato a talleres digitales y la asignación editorial. Todas las reglas aplicables están publicadas en /reembolsos y /terminos.",
    },
    {
      q: "¿Qué hace el Diagnóstico Editorial de Autor?",
      a: "En 60 segundos evalúa tu objetivo principal, etapa actual del manuscrito, tema y plazo para recomendarte si te conviene tu libro individual, una colección colaborativa o iniciar desde cero, preparando tu resumen directo para WhatsApp.",
    },
    {
      q: "¿Cuánto tiempo toma publicar un libro, quién lo comercializa y cómo se generan ingresos?",
      a: "Los plazos son estimados (alrededor de 8 a 12 semanas en coautoría y 3 a 5 meses en libro individual) porque dependen de la etapa del libro, tus entregas y el número de coautores, con la certeza de que la obra se realizará (pudiendo ajustarse el enfoque colectivo si hiciera falta quórum, sin dañar la estructura). Mentes Maestras Editorial es la única entidad facultada para comercializar los libros en línea y en físico; cada autor es el primer promotor de su obra para su marca personal, y en libros colaborativos se pueden generar ingresos por ventas proporcionalmente a lo que cada coautor promociona.",
    },
    {
      q: "¿Cómo puedo postularme como coautora en 100 Mujeres Cambiando el Mundo?",
      a: "Completa el formulario especial de postulación para 100 Mujeres Cambiando el Mundo en la página principal o en /100-mujeres, revisa la ficha técnica oficial en PDF y agenda una breve valoración editorial por WhatsApp para apartar tu capítulo.",
    },
  ] satisfies FaqItem[],
};
