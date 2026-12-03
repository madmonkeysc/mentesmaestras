import { Link } from "react-router-dom";
import { MM_DATA } from "@/data/editorialData";
import { MagneticButton } from "@/components/ui/MagneticButton";

interface TermsClause {
  id: string;
  num: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

const TERMS_HIGHLIGHTS = [
  "Comercialización exclusiva: Mentes Maestras Editorial (operada por Specter Technologies and Consulting S.A.S.) es la única entidad con derecho a comercializar en línea y en físico las obras publicadas bajo el sello.",
  "Autor como primer promotor: cada autor impulsa su libro como activo central de su marca personal; no existen garantías numéricas de ventas.",
  "Ingresos proporcionales en coautorías: los coautores pueden generar ingresos por ventas únicamente de forma proporcional a lo que ellos mismos promocionan.",
  "Cero reembolsos y plazos flexibles: no hay devoluciones; los tiempos pueden ajustarse según avance y número de autores, y en colecciones específicas puede cambiarse el enfoque sin dañar la estructura del libro.",
  "Facturación CFDI y consentimiento auditable: toda solicitud de factura fiscal debe realizarse 3 a 5 días antes de terminar el mes en curso del pago; todo registro en el sitio deja evidencia auditable de aceptación.",
];

const TERMS_CLAUSES: TermsClause[] = [
  {
    id: "identidad-objeto",
    num: "01",
    title: "Identidad de la Editorial, operador legal y ámbito de aplicación",
    paragraphs: [
      "Los presentes Términos y Condiciones Generales (en adelante, los «Términos») regulan de manera obligatoria el uso del sitio web de Mentes Maestras Editorial, operada legal y comercialmente por la persona moral Specter Technologies and Consulting S.A.S. (en lo sucesivo e indistintamente, la «Editorial»), con domicilio en Lomas del Mirador 117, Ciudad Corregidora, Querétaro, C.P. 76116, México, así como toda relación precontractual, contractual, editorial y comercial celebrada con aspirantes, autores individuales, coautores, suscriptores y compradores.",
      "Los servicios editoriales están dirigidos a personas mayores de 18 años o representantes legales debidamente facultados. Su alcance comprende las modalidades de publicación individual bajo nuestro Sello Editorial, las convocatorias y colecciones colaborativas (entre ellas «100 Mujeres Cambiando el Mundo», «Renuncia», «¡Fracasa!», «Código Cien» y demás títulos colectivos), el Diagnóstico de Autor, los formularios de perfilamiento, las mentorías o talleres formativos y el catálogo editorial.",
    ],
  },
  {
    id: "aceptacion-prelacion",
    num: "02",
    title: "Aceptación vinculante, consentimiento auditable y prelación contractual",
    paragraphs: [
      "Toda persona que navegue este sitio, complete un formulario de perfilamiento o postulación, realice un pago total o parcial, o firme una carta de intención o contrato de edición acepta de manera plena y sin reservas quedar vinculada por estos Términos, por nuestra Política de Reembolso y por la Política de Privacidad vigente.",
      "Consentimiento electrónico auditable: cada envío de formulario web, diagnóstico, descarga o confirmación de pago registra la fecha y hora exacta (ISO timestamp), la ruta de origen, la versión legal aplicable (2026-11) y los metadatos de verificación correspondientes en nuestro sistema CRM (crm.mentesmaestraseditorial.com), constituyendo consentimiento electrónico válido conforme al Código de Comercio y al Código Civil Federal.",
      "Cuando exista un contrato específico de edición o coautoría suscrito de forma autógrafa o electrónica entre Specter Technologies and Consulting S.A.S. (Mentes Maestras Editorial) y el Autor, prevalecerán las cláusulas particulares de dicho instrumento respecto de montos y alcances puntuales, aplicándose estos Términos de manera supletoria y complementaria en todo lo no expresamente opuesto.",
    ],
  },
  {
    id: "modalidades-servicios",
    num: "03",
    title: "Modalidades editoriales y delimitación de alcances",
    paragraphs: [
      "Mentes Maestras Editorial opera dos rutas principales de publicación claramente diferenciadas:",
    ],
    bullets: [
      "Libro Individual (Sello Editorial Integral): acompañamiento integral que comprende arquitectura temática, dictamen o informe de lectura según corresponda, corrección ortotipográfica y de estilo, diseño de portada, diagramación interior, carga en plataforma de comercialización digital e impresión bajo demanda y guía estratégica de lanzamiento, limitado estrictamente a los entregables contratados.",
      "Libro Colaborativo (Coautoría Estratégica): integración de un capítulo redactado por el coautor dentro de una obra temática compartida junto con otros autores seleccionados bajo curaduría de la Editorial, compartiendo diseño editorial general, edición conjunta, publicación bajo el sello y visibilidad comunitaria.",
      "Cualquier servicio no especificado expresamente por escrito en la propuesta o contrato (por ejemplo, pauta publicitaria pagada en redes o medios, traducciones adicionales, giras presenciales o producción audiovisual externa) se considerará excluido salvo contratación independiente.",
    ],
  },
  {
    id: "obligaciones-autor",
    num: "04",
    title: "Obligaciones del Autor y del Coautor",
    paragraphs: [
      "Para el correcto desarrollo editorial de su obra o capítulo, el Autor o Coautor se obliga expresamente a:",
    ],
    bullets: [
      "Entregar en tiempo y forma su manuscrito, borrador, capítulo, semblanza biográfica, fotografía profesional y respuestas de revisión en los formatos editables solicitados por la Editorial.",
      "Atender de manera diligente las observaciones técnicas de corrección de estilo, estructura y extensión máxima/mínima establecida en la ficha técnica de su proyecto.",
      "Aprobar o solicitar ajustes concretos sobre sus galeras o pruebas finales dentro del plazo fijado; la falta de respuesta tras el plazo notificado facultará a la Editorial para avanzar con la versión corregida para no frenar el ciclo editorial.",
      "Mantener trato respetuoso hacia el equipo editorial y demás coautores participantes.",
    ],
  },
  {
    id: "tiempos-y-continuidad",
    num: "05",
    title: "Tiempos de publicación, plazos estimados y certeza de ejecución",
    paragraphs: [
      "El Autor reconoce expresamente que la duración del proceso editorial depende no solo de la gestión de Mentes Maestras Editorial, sino principalmente del punto de madurez del libro al momento de contratar, de la celeridad del Autor en entregar avances y aprobaciones, de tiempos de plataformas externas (Amazon KDP, imprentas, paquetería o trámites oficiales) y, en el caso de libros colaborativos, del número de autores participantes y del cumplimiento conjunto en la entrega de capítulos.",
      "Por tal motivo, todo calendario comunicado representa una estimación logística y puede extenderse cuando las condiciones operativas o de integración grupal así lo requieran. No obstante lo anterior, Mentes Maestras Editorial garantiza y brinda certeza al Autor de que los libros formalmente contratados se producirán y publicarán; ninguna extensión operativa justificada constituirá incumplimiento ni habilitará solicitudes de reembolso.",
    ],
  },
  {
    id: "cambio-de-enfoque",
    num: "06",
    title: "Facultad de cambio de enfoque en publicaciones específicas",
    paragraphs: [
      "En proyectos colectivos, series o convocatorias específicas cuyo lanzamiento dependa de reunir un grupo mínimo de autores, si por causas de mercado o falta de quórum no se alcanza a reunir el número proyectado de coautores para esa temática puntual, Mentes Maestras Editorial se reserva la facultad expresa de cambiar, adaptar o ampliar el enfoque temático, el subtítulo o la colección del libro.",
      "Dicho ajuste editorial tendrá como único objetivo concretar la publicación efectiva de la obra y proteger la inversión realizada por los autores integrados, realizándose siempre sin dañar la estructura de fondo, la calidad literaria ni la identidad del capítulo aportado por el Autor. Esta adecuación excluye cualquier derecho de devolución o reclamo de daños.",
    ],
  },
  {
    id: "propiedad-intelectual-indemnidad",
    num: "07",
    title: "Propiedad intelectual, originalidad, uso responsable de IA e indemnidad",
    paragraphs: [
      "El Autor conserva la titularidad de sus derechos morales de paternidad intelectual sobre su texto original conforme a la Ley Federal del Derecho de Autor (LFDA), y concede a Mentes Maestras Editorial la licencia patrimonial exclusiva de edición, reproducción, adaptación editorial, distribución, comunicación pública y comercialización en formatos impreso, digital y, en su caso, audio para todo el mundo.",
      "Por su parte, la Editorial es propietaria exclusiva de los archivos de diagramación interior (maqueta final, PDF/EPUB de producción), diseño gráfico de portadas creadas por su equipo, la marca «Mentes Maestras Editorial», los nombres de sus colecciones, sus guías metodológicas, cursos y materiales formativos.",
      "El Autor declara bajo protesta de decir verdad que su manuscrito o capítulo es 100% original e inédito, que no infringe derechos de autor, marcas, privacidad, secretos empresariales ni contiene afirmaciones difamatorias, incluso cuando hubiera empleado herramientas tecnológicas o de inteligencia artificial como apoyo de redacción. El Autor se obliga a sacar en paz y a salvo e indemnizar íntegramente a Mentes Maestras Editorial frente a cualquier reclamación de terceros, retiro en plataformas como Amazon, multas, indemnizaciones y honorarios legales derivados de falsedad o plagio en su contenido.",
    ],
  },
  {
    id: "exclusividad-comercializacion",
    num: "08",
    title: "Exclusividad absoluta de comercialización en línea y en formato físico",
    paragraphs: [
      "Se establece de forma expresa, absoluta e irrevocable que Mentes Maestras Editorial es la única persona autorizada con derecho exclusivo para comercializar, listar, distribuir, fijar precios de venta y vender los libros individuales y colaborativos publicados bajo su sello, tanto en línea (Amazon, tiendas digitales, librerías virtuales, marketplaces y catálogo oficial web) como en formato físico (tirajes impresos, distribución comercial y puntos de venta).",
      "Queda estrictamente prohibido al Autor o Coautor subir la obra completa o su versión maquetada por cuenta propia a Amazon KDP, plataformas de libros digitales o comercios electrónicos propios o de terceros, reproducir o imprimir ejemplares sin autorización expresa por escrito de la Editorial, o comercializar archivos PDF/EPUB maquetados bajo el sello.",
      "Cuando el Autor o Coautor desee contar con ejemplares impresos adicionales para entrega a clientes, conferencias, mentorías o venta directa en mano durante sus eventos presenciales, deberá adquirir dichos lotes directamente a través de Mentes Maestras Editorial bajo las tarifas preferenciales de autor o coautor vigentes.",
    ],
  },
  {
    id: "promocion-marca-personal",
    num: "09",
    title: "El Autor como primer promotor de su libro y ausencia de garantía de ventas",
    paragraphs: [
      "El Autor reconoce plenamente que es el primer y principal responsable de promover, difundir y posicionar su propio libro, entendiendo que la obra publicada constituye un activo estratégico directamente ligado a la construcción, credibilidad y crecimiento de su propia marca personal, consultoría o negocio.",
      "Mentes Maestras Editorial ejecuta las acciones editoriales y de lanzamiento comprendidas en cada programa, pero en ningún momento garantiza volúmenes mínimos de ventas, montos determinados de utilidades comerciales, retorno financiero específico ni certificaciones o posicionamientos de «bestseller» en plataformas terceras.",
    ],
  },
  {
    id: "ingresos-proporcionales-colaborativos",
    num: "10",
    title: "Ingresos y regalías proporcionales en libros colaborativos",
    paragraphs: [
      "En los libros colaborativos o coautorías integradas por múltiples participantes, la distribución económica derivada de la venta de ejemplares publicados funciona bajo un esquema estricto de correspondencia directa con el esfuerzo promocional individual:",
    ],
    bullets: [
      "Los coautores tienen la posibilidad de generar ingresos o compensación económica por concepto de ventas únicamente de manera proporcional a las ventas verificables generadas directamente gracias a su propia promoción, difusión o enlaces/referidos asignados.",
      "Cualquier liquidación aplicable se calculará sobre ingresos netos efectivamente recaudados y liquidados a la Editorial por el canal de venta respectivo, después de descontar costos de impresión o producción por demanda, comisiones de Amazon o pasarelas bancarias, envíos y retenciones fiscales aplicables, conforme al anexo económico vigente.",
      "Ningún coautor adquirirá derecho de cobro ni participación sobre ventas generadas por las campañas de otros coautores ni sobre ventas orgánicas o institucionales realizadas directamente por los canales propios de Mentes Maestras Editorial sin intervención acreditable del coautor.",
      "En libros individuales (obra propia exclusiva), el esquema de regalías netas sobre ventas directas o plataformas se regirá por lo pactado en el contrato particular de edición correspondiente.",
    ],
  },
  {
    id: "pagos-y-no-reembolso",
    num: "11",
    title: "Condiciones de pago, cero reembolsos, facturación CFDI y contracargos",
    paragraphs: [
      "Todo pago de apartado, anticipo, parcialidad o liquidación se realiza en favor de Specter Technologies and Consulting S.A.S. (operadora de Mentes Maestras Editorial) y se rige estrictamente por nuestra Política de Reembolso (/reembolsos), la cual forma parte inseparable de estos Términos.",
      "No existe posibilidad de reembolso total ni parcial desde el primer pago. Asimismo, cualquier demora superior a diez (10) días naturales en parcialidades suspenderá las etapas de edición hasta su regularización, y queda estrictamente prohibido iniciar contracargos bancarios indebidos por servicios o accesos digitales legítimamente habilitados.",
      "Facturación fiscal (CFDI en México): el Autor o comprador que requiera comprobante fiscal digital por internet (CFDI) emitido por Specter Technologies and Consulting S.A.S. deberá solicitarlo de forma obligatoria entre 3 a 5 días antes de terminar el mes en curso en que se efectuó el pago, enviando al correo contacto@mentesmaestraseditorial.com su Constancia de Situación Fiscal (CSF) actualizada en PDF, RFC, razón social, régimen fiscal, código postal fiscal, uso de CFDI y comprobante de pago. Por cierre contable y fiscal mensual, no procede la emisión ni refacturación extemporánea de pagos correspondientes a meses anteriores.",
    ],
  },
  {
    id: "licencia-imagen-y-testimonios",
    num: "12",
    title: "Autorización de uso de nombre, imagen, biografía y testimonios",
    paragraphs: [
      "El Autor otorga a Mentes Maestras Editorial autorización gratuita, mundial y vigente durante todo el plazo de comercialización de la obra para reproducir y exhibir su nombre, retrato fotográfico, reseña biográfica, perfil de LinkedIn o sitio web, extractos de su obra, portada y opiniones dentro del sitio web de la Editorial (incluyendo galerías de coautores, gafetes digitales, globo de presencia y catálogo), redes sociales, campañas de difusión y dossiers comerciales.",
    ],
  },
  {
    id: "confidencialidad-cursos",
    num: "13",
    title: "Uso personal de materiales formativos y prohibición de reventa",
    paragraphs: [
      "Los cursos, talleres en video, plantillas, guías de escritura, listas de verificación y documentos entregados durante los programas constituyen propiedad intelectual reservada de Mentes Maestras Editorial. Se otorgan mediante licencia personal e intransferible exclusivamente para uso del Autor inscrito.",
      "Queda prohibida su reproducción, compartición pública, cesión a terceros, carga en plataformas ajenas o comercialización total o parcial.",
    ],
  },
  {
    id: "responsabilidad-fuerza-mayor-jurisdiccion",
    num: "14",
    title: "Limitación de responsabilidad, fuerza mayor, divisibilidad y jurisdicción",
    paragraphs: [
      "Mentes Maestras Editorial no será responsable por suspensiones técnicas de plataformas de terceros (Amazon, servicios de mensajería o paqueterías), casos fortuitos o fuerza mayor, ni por daños indirectos, lucro cesante o pérdidas comerciales derivadas del uso o falta de promoción del libro por parte del Autor. En cualquier escenario legalmente procedente, la responsabilidad total máxima acumulada de la Editorial frente al Autor quedará limitada al monto efectivamente pagado por este en el programa específico en cuestión, sin perjuicio de las disposiciones legales irrenunciables que resulten aplicables.",
      "Si alguna cláusula de estos Términos fuera declarada inválida o inaplicable, las restantes conservarán plena eficacia jurídica. Para cualquier controversia o reclamación se observará primero un periodo obligatorio de aclaración escrita de quince (15) días hábiles dirigido a contacto@mentesmaestraseditorial.com, sometiéndose posteriormente a las leyes vigentes en los Estados Unidos Mexicanos y a la jurisdicción exclusiva de los tribunales competentes del Estado de Querétaro, México.",
    ],
  },
  {
    id: "modificaciones-y-criterio-editorial",
    num: "15",
    title: "Derecho de modificación unilateral y criterio editorial final",
    paragraphs: [
      "Modificaciones a políticas, términos, tarifas y sitio web: Mentes Maestras Editorial se reserva el derecho de modificar, actualizar, ampliar o sustituir en cualquier momento y cuando lo considere necesario los presentes Términos y Condiciones, la Política de Reembolso, el Aviso de Privacidad, las tarifas vigentes, los programas editoriales y el contenido del sitio web, sin necesidad de aviso previo individual. Las modificaciones entrarán en vigor a partir de su publicación en el sitio con la fecha de actualización correspondiente; el uso continuado del sitio o la contratación posterior implica su aceptación expresa. En contratos particulares ya firmados, las modificaciones operativas o de formato aplican en lo que no afecten derechos adquiridos de orden público.",
      "Criterio editorial y facultad de ajustes sobre la obra: Mentes Maestras Editorial se reserva el criterio editorial final y el derecho de realizar los ajustes técnicos, de estilo, ortotipografía, orden de capítulos, portada comercial, maquetación, formato, canales de distribución o estrategia de publicación que considere necesarios para asegurar la calidad profesional y la viabilidad comercial del libro bajo el sello.",
    ],
  },
];

export function TerminosPage() {
  return (
    <>
      <section
        data-character-pose="reading"
        data-character-theme="dark"
        data-character-tip="Leyendo..."
        className="editorial-grain bg-[#070709] py-16 text-white sm:py-20"
      >
        <div className="container mx-auto max-w-[1200px] px-5">
          <nav
            className="mb-4 flex flex-wrap items-center gap-2 font-mono text-xs text-white/60"
            aria-label="Ruta de navegación"
          >
            <Link to="/" className="hover:text-[#FCF200]">
              Inicio
            </Link>
            <span>/</span>
            <span className="text-white">Términos y Condiciones</span>
          </nav>
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#FCF200]">
            Marco contractual editorial · Actualización: Noviembre 2026
          </span>
          <h1 className="mt-3 max-w-3xl font-display text-[clamp(2rem,4.2vw,3.3rem)] font-extrabold leading-tight">
            Términos y <em className="serif-gold not-italic">Condiciones</em> Generales de
            Contratación Editorial
          </h1>
          <p className="mt-4 max-w-2xl text-base text-white/78">
            Condiciones aplicables a libros individuales bajo el Sello Editorial, libros
            colaborativos, uso del sitio web, comercialización exclusiva y esquema promocional de
            autor.
          </p>
        </div>
      </section>

      <section
        data-character-pose="reading"
        data-character-theme="light"
        data-character-tip="Leyendo..."
        className="bg-[#F7F7F9] py-16 text-[#0A0A0E] sm:py-20"
      >
        <div className="container mx-auto max-w-[1200px] px-5">
          {/* Resumen clave */}
          <div className="mb-12 rounded-3xl border border-black/10 bg-white p-6 shadow-sm sm:p-8">
            <span className="inline-block rounded-full bg-[#0A0A0E] px-3 py-1 font-mono text-[0.68rem] font-bold uppercase tracking-wider text-[#FCF200]">
              Cláusulas esenciales para autores y coautores
            </span>
            <ul className="mt-4 grid gap-3 text-sm leading-relaxed text-[#43434D] md:grid-cols-2">
              {TERMS_HIGHLIGHTS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 rounded-xl border border-black/10 bg-[#F7F7F9] p-3.5"
                >
                  <span className="font-mono font-bold text-[#0A0A0E]" aria-hidden="true">
                    ✦
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid items-start gap-10 lg:grid-cols-[290px_1fr]">
            {/* Índice sticky */}
            <aside className="rounded-2xl border border-black/10 bg-white p-5 shadow-sm lg:sticky lg:top-24">
              <span className="font-condensed text-xs font-semibold uppercase tracking-[0.2em] text-[#0A0A0E]">
                Cláusulas contractuales
              </span>
              <ul className="mt-3 space-y-1.5 text-xs sm:text-sm">
                {TERMS_CLAUSES.map((clause) => (
                  <li key={clause.id}>
                    <a
                      href={`#${clause.id}`}
                      className="flex items-start gap-2 rounded-lg px-2 py-1.5 font-medium text-[#43434D] transition-colors hover:bg-[#FCF200]/25 hover:text-[#0A0A0E]"
                    >
                      <span className="font-mono text-[11px] font-bold text-[#0A0A0E]">
                        {clause.num}
                      </span>
                      <span className="leading-snug">{clause.title}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </aside>

            {/* Contenido */}
            <article className="space-y-8">
              {TERMS_CLAUSES.map((clause) => (
                <section
                  key={clause.id}
                  id={clause.id}
                  className="scroll-mt-28 rounded-2xl border border-black/10 bg-white p-6 shadow-sm sm:p-7"
                >
                  <span className="inline-block rounded-md bg-[#FCF200] px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#0A0A0E]">
                    Cláusula {clause.num}
                  </span>
                  <h2 className="mt-2.5 font-display text-xl font-extrabold text-[#0A0A0E] sm:text-2xl">
                    {clause.title}
                  </h2>
                  <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#43434D] sm:text-base">
                    {clause.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                    {clause.bullets && (
                      <ul className="list-disc space-y-2 pl-5 pt-1">
                        {clause.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </section>
              ))}

              <section className="rounded-2xl border border-[#0A0A0E] bg-[#070709] p-6 text-white sm:p-7">
                <h2 className="font-display text-lg font-bold text-[#FCF200]">
                  Notificaciones legales y domicilio contractual
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-white/80">
                  Operado por <strong className="text-white">{MM_DATA.brand.legalName}</strong> ·{" "}
                  {MM_DATA.brand.name} · {MM_DATA.contact.address}. Correo:{" "}
                  <a href={`mailto:${MM_DATA.contact.email}`} className="text-[#FCF200] underline">
                    {MM_DATA.contact.email}
                  </a>{" "}
                  · Atención de autores: {MM_DATA.contact.whatsappDisplay} · Solicitudes de CFDI:{" "}
                  {MM_DATA.brand.invoiceCutoff}.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <MagneticButton to="/reembolsos" variant="gold" size="sm">
                    Ver Política de No Reembolso →
                  </MagneticButton>
                  <MagneticButton to="/privacidad" variant="dark-outline" size="sm">
                    Política de Privacidad
                  </MagneticButton>
                  <MagneticButton to="/contacto" variant="dark-outline" size="sm">
                    Contacto Editorial
                  </MagneticButton>
                </div>
              </section>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
