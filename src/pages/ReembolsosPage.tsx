import { Link } from "react-router-dom";
import { MM_DATA } from "@/data/editorialData";
import { MagneticButton } from "@/components/ui/MagneticButton";

interface LegalClause {
  id: string;
  num: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

const REEMBOLSOS_SUMMARY = [
  "No existe posibilidad de reembolso total ni parcial una vez confirmado o apartado tu programa o coautoría; condición expuesta verbalmente desde la primera sesión y charla informativa.",
  "Los plazos de publicación son estimados y dependen del avance del manuscrito, del número de autores en obras colaborativas y de plataformas externas, con garantía firme de que los libros se realizarán.",
  "Si no se reúne el cupo proyectado para una colección específica, la Editorial podrá cambiar el enfoque editorial del libro sin dañar la estructura de tu obra para asegurar su publicación.",
  "Envíos físicos y reposición: pedidos directos se despachan en 3 a 5 días hábiles estimados; ante defecto de impresión o daño reportado en 7 días naturales con evidencia, la Editorial cubre la guía prepagada de reposición.",
  "Facturación CFDI (Specter Technologies and Consulting S.A.S.): solicitar factura entre 3 a 5 días antes de terminar el mes en curso en que se efectuó el pago.",
];

const REEMBOLSOS_CLAUSES: LegalClause[] = [
  {
    id: "alcance-consentimiento",
    num: "01",
    title: "Alcance, operador legal y consentimiento informado auditable",
    paragraphs: [
      "La presente Política de Reembolso, Plazos, Envíos y Facturación (en adelante, la «Política») rige de manera obligatoria para toda contratación, apartado, anticipo, pago parcial o liquidación total realizada ante Specter Technologies and Consulting S.A.S., operadora legal de Mentes Maestras Editorial (con domicilio en Lomas del Mirador 117, Ciudad Corregidora, Querétaro, C.P. 76116, México), respecto de publicaciones individuales bajo nuestro Sello Editorial, participaciones en colecciones o libros colaborativos (incluyendo «100 Mujeres Cambiando el Mundo», «Renuncia», «¡Fracasa!», «Código Cien» y colecciones temáticas futuras), programas de incubación de autor, consultoría editorial, talleres digitales y adquisición de obras del catálogo.",
      "El autor, coautor o adquirente (en adelante, el «Autor») reconoce expresamente que la regla absoluta de no devolución y las condiciones de publicación se informan de manera clara desde la primera sesión, llamada o charla exploratoria, en las fichas técnicas de cada proyecto, en los formularios de registro y de forma pública y permanente en este sitio web antes de efectuar cualquier pago.",
      "Consentimiento auditable: el envío de cualquier formulario del sitio y la realización de cualquier transferencia bancaria, depósito, cargo con tarjeta o abono inicial registran evidencia auditable (marca temporal ISO, ruta de formulario, datos de contacto y versión legal 2026-11) y constituyen manifestación expresa, libre e irrevocable de consentimiento informado respecto a esta Política y a nuestros Términos y Condiciones Generales.",
    ],
  },
  {
    id: "cero-reembolsos",
    num: "02",
    title: "Política estricta de cero reembolsos (no hay devoluciones totales ni parciales)",
    paragraphs: [
      "Por la naturaleza intelectual, artesanal, digital y de cupo reservado de nuestros programas editoriales, se establece expresamente que no existe posibilidad de reembolso total ni parcial de anticipos, apartados, mensualidades o pagos totales bajo ninguna circunstancia derivada de cambio de opinión, desistimiento unilateral, falta de tiempo, reestructura personal o motivos ajenos a Mentes Maestras Editorial.",
      "Esta política se sustenta en la asignación inmediata e irreversible de recursos que ocurren desde el instante en que se confirma el ingreso del Autor:",
    ],
    bullets: [
      "Habilitación inmediata de contenido digital consumible: cursos en video, talleres grabados, guías metodológicas, plantillas de escritura y acceso a la metodología editorial propietaria.",
      "Bloqueo exclusivo de lugar o capítulo en ediciones colaborativas con cupo limitado, desplazando a otros posibles aspirantes o cerrando etapas de integración de grupo.",
      "Asignación de horas de equipo editorial especializado: análisis diagnóstico, sesiones de acompañamiento, dictaminación, programación de corrección de estilo, diseño de portada, maquetación y gestión administrativa.",
      "Compromisos operativos, de registro, infraestructura y coordinación editorial asumidos por la Editorial desde la confirmación del programa.",
    ],
  },
  {
    id: "tiempos-y-garantia",
    num: "03",
    title: "Naturaleza estimada de los tiempos de publicación y garantía de realización",
    paragraphs: [
      "Todos los calendarios y tiempos de publicación comunicados verbalmente, en fichas técnicas o en este sitio son estrictamente estimados y de carácter referencial, nunca plazos fatales automáticos ni garantía de fecha fija de salida al mercado.",
      "El Autor comprende y acepta que los tiempos reales de publicación no dependen exclusivamente de Mentes Maestras Editorial, sino de variables críticas como: (i) el punto exacto del proceso en que se encuentra el libro al momento de contratar (idea inicial, notas, borrador avanzado o manuscrito cerrado); (ii) la puntualidad y calidad con que el Autor entregue borradores, biografía, fotografía, visto bueno de galeras y validaciones finales; (iii) en libros colaborativos, el número total de autores requeridos para integrar la obra y el ritmo colectivo de entrega de todos los coautores; y (iv) tiempos administrativos de plataformas externas como Amazon KDP, imprentas, paquetería o registros oficiales.",
      "Extensión operativa con certeza de publicación: cuando por el número de autores, ajustes de calendario o dependencia de entregas sea necesario extender el cronograma inicial, dicha prórroga operativa no constituye incumplimiento contractual ni da origen a derecho de cancelación o devolución. Mentes Maestras Editorial mantiene el compromiso firme y la certeza de que los libros contratados se realizarán, editarán y publicarán hasta ver la obra materializada.",
    ],
  },
  {
    id: "cambio-de-enfoque",
    num: "04",
    title: "Facultad editorial de cambio de enfoque en colecciones específicas",
    paragraphs: [
      "En el caso de libros colaborativos o convocatorias temáticas específicas que requieran reunir un quórum mínimo o número determinado de autores para su viabilidad comercial y editorial, si transcurrido el periodo estimado de convocatoria no se logra reunir la totalidad de autores originalmente proyectada para dicha temática particular, Mentes Maestras Editorial queda expresamente facultada para modificar o ajustar el título comercial, la colección integradora o el enfoque editorial del libro.",
      "Esta medida estratégica tiene como finalidad salvaguardar el lanzamiento efectivo de la obra y proteger la inversión de los autores ya confirmados, garantizando en todo momento que dicho cambio de enfoque se ejecutará sin dañar la estructura literaria, la coherencia profesional ni la integridad del capítulo escrito por el Autor.",
      "El ejercicio legítimo de esta facultad de reenfocar la obra para asegurar su publicación constituye cumplimiento pleno por parte de la Editorial y en ningún caso generará derecho a reembolso, indemnización o penalización alguna.",
    ],
  },
  {
    id: "abandono-y-mora",
    num: "05",
    title: "Abandono del proyecto, incumplimiento de entregas y mora en pagos",
    paragraphs: [
      "El abandono unilateral del proyecto editorial por parte del Autor, su falta de respuesta por más de treinta (30) días naturales consecutivos tras requerimientos escritos o la omisión en la entrega de su manuscrito o capítulo dentro de las fechas límite comunicadas no obligará a Mentes Maestras Editorial a restituir cantidad alguna, quedando los montos abonados a favor de la Editorial como compensación justa por los recursos, espacios y servicios devengados y reservados.",
      "En libros colaborativos, la falta de entrega de un coautor no podrá detener indefinidamente al resto del grupo. Agotado el plazo de gracia notificado por correo o WhatsApp, la Editorial podrá cerrar la edición sin dicho capítulo. Únicamente a entera discreción de la Editorial, y siempre que el Autor se encuentre al corriente de sus pagos, podrá otorgarse un crédito editorial no reembolsable ni transferible válido hasta por seis (6) meses para incorporarse a una edición futura equivalente, sujeto a disponibilidad de cupo y posibles actualizaciones de tarifa.",
      "Cuando se haya pactado pago en parcialidades, el retraso superior a diez (10) días naturales en cualquier exhibición faculta a la Editorial a suspender sesiones, revisiones, accesos y maquetación hasta su regularización, sin responsabilidad por demoras acumuladas.",
    ],
  },
  {
    id: "contracargos",
    num: "06",
    title: "Prohibición de contracargos bancarios y disputas improcedentes",
    paragraphs: [
      "El Autor se obliga a abstenerse de iniciar contracargos («chargebacks»), aclaraciones de cargo no reconocido o reversos bancarios respecto de operaciones voluntarias donde se hayan habilitado recursos digitales, sesiones, apartados editoriales o avances de producción.",
      "La promoción de un contracargo injustificado constituirá incumplimiento grave de contrato y autorizará a Mentes Maestras Editorial a: (a) exhibir ante la institución bancaria o pasarela de pago esta Política aceptada, comprobantes de acceso digital, historial de conversaciones (WhatsApp y correo), diagnósticos o avances editoriales; (b) revocar o suspender de forma inmediata accesos formativos, derechos de inclusión en la obra y distribución; y (c) reclamar el reembolso de comisiones bancarias por disputa y gastos legales de defensa.",
    ],
  },
  {
    id: "fisicos-y-amazon",
    num: "07",
    title: "Ejemplares impresos, tiempos de despacho, guía de reposición y Amazon",
    paragraphs: [
      "En compras directas de ejemplares impresos a través del catálogo de Mentes Maestras Editorial (Specter Technologies and Consulting S.A.S.) no aplican devoluciones ni reembolsos por cambio de opinión una vez confirmado el pedido y procesado el envío.",
      "Tiempos de despacho y entrega: los pedidos directos confirmados entran en preparación logística en un plazo estimado de 3 a 5 días hábiles posteriores a la validación del pago, con tiempo de tránsito nacional en México estimado de 3 a 7 días hábiles mediante paquetería comercial (los envíos internacionales están sujetos a tiempos aduanales y de mensajería del país destino).",
      "Reposición con guía pagada por la Editorial: únicamente procederá reposición sin costo adicional cuando el ejemplar presente fallas evidentes de impresión, encuadernación defectuosa de fábrica o daños graves atribuibles al traslado, siempre que el adquirente lo reporte con evidencia fotográfica o en video al correo contacto@mentesmaestraseditorial.com dentro de los siete (7) días naturales siguientes a la recepción del paquete. Validada la incidencia, Specter Technologies and Consulting S.A.S. emitirá y cubrirá el costo íntegro de la guía prepagada de recolección/envío del ejemplar de reposición.",
      "Para ejemplares adquiridos directamente en Amazon o mediante librerías y plataformas terceras, aplican exclusivamente las políticas de devolución, logística y garantía vigentes de dicha plataforma tercera.",
    ],
  },
  {
    id: "relacion-comercializacion",
    num: "08",
    title: "Comercialización exclusiva e ingresos por promoción",
    paragraphs: [
      "Se recuerda al Autor que la contratación de cualquier servicio editorial conlleva además la aceptación íntegra de las reglas de propiedad comercial detalladas en nuestros Términos y Condiciones: Specter Technologies and Consulting S.A.S., como operadora legal de Mentes Maestras Editorial, es la única persona moral/titular autorizada para comercializar la obra publicada tanto en línea como en formato físico.",
      "Asimismo, el Autor es el primer y principal impulsor promocional de su propio libro al constituir una herramienta directa de su marca personal; en los libros colaborativos, cualquier posibilidad de generar ingresos o participación económica sobre ventas de ejemplares aplicará única y proporcionalmente respecto de las ventas atribuibles de forma verificable a la promoción directa del propio Autor conforme al anexo comercial aplicable.",
    ],
  },
  {
    id: "aclaracion-previa",
    num: "09",
    title: "Procedimiento obligatorio de aclaración administrativa previa",
    paragraphs: [
      "Antes de iniciar cualquier reclamación externa o administrativa, el Autor se compromete a presentar cualquier solicitud de revisión, aclaración operativa o inconformidad por escrito dirigido a contacto@mentesmaestraseditorial.com con copia a mentes.maestraseditorial@gmail.com, adjuntando nombre completo, comprobante de pago, obra o programa contratado y exposición puntual de motivos.",
      "Mentes Maestras Editorial analizará cada solicitud y emitirá respuesta formal motivada dentro de un plazo de hasta quince (15) días hábiles buscando siempre una solución editorial viable dentro de los límites de esta Política.",
    ],
  },
  {
    id: "legislacion-jurisdiccion",
    num: "10",
    title: "Marco legal aplicable, divisibilidad y jurisdicción",
    paragraphs: [
      "Esta Política se interpreta de conformidad con las leyes federales de los Estados Unidos Mexicanos, incluyendo el Código Civil Federal, el Código de Comercio, la Ley Federal del Derecho de Autor y las disposiciones de orden público aplicables de la Ley Federal de Protección al Consumidor en lo que resulten irrenunciables.",
      "Si cualquier disposición de este documento llegara a ser declarada nula o inaplicable por autoridad competente, las demás cláusulas conservarán plena vigencia y fuerza obligatoria. Para toda controversia derivada de la interpretación o cumplimiento de esta Política, las partes se someten expresamente a la jurisdicción de los tribunales competentes del Estado de Querétaro, México, renunciando a cualquier otro fuero presente o futuro que pudiera corresponderles por razón de domicilio.",
    ],
  },
  {
    id: "modificaciones-politica",
    num: "11",
    title: "Derecho de modificación y actualización de esta política",
    paragraphs: [
      "Mentes Maestras Editorial (Specter Technologies and Consulting S.A.S.) se reserva el derecho de modificar, actualizar, ampliar o sustituir en cualquier momento y cuando lo considere necesario la presente Política de Reembolso, sus tarifas vigentes y sus condiciones operativas, sin necesidad de aviso previo individual.",
      "Cualquier modificación entrará en vigor a partir de su publicación en este sitio web; el uso continuado del sitio o cualquier contratación posterior implica su aceptación expresa. Respecto de contratos particulares ya firmados, las adecuaciones operativas o de formato aplicarán en todo aquello que no contravenga derechos adquiridos de orden público.",
    ],
  },
  {
    id: "facturacion-cfdi",
    num: "12",
    title: "Plazo obligatorio de facturación fiscal (CFDI)",
    paragraphs: [
      "La emisión de facturas fiscales (CFDI en México) por concepto de servicios editoriales, programas de coautoría o compra de ejemplares corre a cargo de Specter Technologies and Consulting S.A.S.",
      "Todo comprobante CFDI deberá solicitarse obligatoriamente entre 3 a 5 días antes de terminar el mes en curso en que se efectuó el pago, enviando al correo contacto@mentesmaestraseditorial.com la Constancia de Situación Fiscal (CSF) actualizada en formato PDF, RFC, razón social, código postal fiscal, régimen fiscal, uso de CFDI y comprobante de pago. Transcurrido el cierre fiscal mensual correspondiente, no será posible emitir ni cancelar facturas de meses previos.",
    ],
  },
];

export function ReembolsosPage() {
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
            <span className="text-white">Política de Reembolso</span>
          </nav>
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#FCF200]">
            Documento contractual vigente · Actualización: Noviembre 2026
          </span>
          <h1 className="mt-3 max-w-3xl font-display text-[clamp(2rem,4.2vw,3.3rem)] font-extrabold leading-tight">
            Política de <em className="serif-gold not-italic">No Reembolso</em>, Plazos y Condiciones
            Comerciales
          </h1>
          <p className="mt-4 max-w-2xl text-base text-white/78">
            Reglas transparentes expuestas desde la primera sesión y disponibles de forma permanente
            para proteger la continuidad de cada libro, la integridad de nuestros grupos
            colaborativos y los derechos editoriales.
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
          {/* Resumen ejecutivo */}
          <div className="mb-12 rounded-3xl border border-black/10 bg-white p-6 shadow-sm sm:p-8">
            <span className="inline-block rounded-full bg-[#0A0A0E] px-3 py-1 font-mono text-[0.68rem] font-bold uppercase tracking-wider text-[#FCF200]">
              Puntos esenciales antes de realizar cualquier pago
            </span>
            <ul className="mt-4 grid gap-3 text-sm leading-relaxed text-[#43434D] md:grid-cols-2">
              {REEMBOLSOS_SUMMARY.map((item) => (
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
            {/* Índice fijo */}
            <aside className="rounded-2xl border border-black/10 bg-white p-5 shadow-sm lg:sticky lg:top-24">
              <span className="font-condensed text-xs font-semibold uppercase tracking-[0.2em] text-[#0A0A0E]">
                Contenido de esta política
              </span>
              <ul className="mt-3 space-y-1.5 text-xs sm:text-sm">
                {REEMBOLSOS_CLAUSES.map((clause) => (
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

            {/* Cláusulas */}
            <article className="space-y-8">
              {REEMBOLSOS_CLAUSES.map((clause) => (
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
                  Datos de contacto administrativo y facturación
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-white/80">
                  Operado por <strong className="text-white">{MM_DATA.brand.legalName}</strong> ·{" "}
                  Domicilio: {MM_DATA.contact.address}. Correo principal:{" "}
                  <a href={`mailto:${MM_DATA.contact.email}`} className="text-[#FCF200] underline">
                    {MM_DATA.contact.email}
                  </a>{" "}
                  · Copia administrativa:{" "}
                  <a
                    href={`mailto:${MM_DATA.contact.emailAlt}`}
                    className="text-[#FCF200] underline"
                  >
                    {MM_DATA.contact.emailAlt}
                  </a>{" "}
                  · WhatsApp Editorial: {MM_DATA.contact.whatsappDisplay} · Facturación CFDI:{" "}
                  {MM_DATA.brand.invoiceCutoff}.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <MagneticButton to="/terminos" variant="gold" size="sm">
                    Leer Términos y Condiciones →
                  </MagneticButton>
                  <MagneticButton to="/privacidad" variant="dark-outline" size="sm">
                    Política de Privacidad
                  </MagneticButton>
                  <MagneticButton to="/" variant="dark-outline" size="sm">
                    Regresar al inicio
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
