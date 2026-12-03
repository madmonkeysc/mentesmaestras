import { Link } from "react-router-dom";
import { MM_DATA } from "@/data/editorialData";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function PrivacidadPage() {
  return (
    <>
      <section
        data-character-pose="reading"
        data-character-theme="dark"
        data-character-tip="Leyendo..."
        className="editorial-grain bg-[#070709] py-16 text-white"
      >
        <div className="container mx-auto max-w-[1200px] px-5">
          <nav className="mb-4 flex items-center gap-2 font-mono text-xs text-white/60" aria-label="Ruta de navegación">
            <Link to="/" className="hover:text-[#FCF200]">Inicio</Link>
            <span>/</span>
            <span className="text-white">Política de privacidad</span>
          </nav>
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#FCF200]">
            Última actualización: Noviembre 2026
          </span>
          <h1 className="mt-3 font-display text-[clamp(2rem,4vw,3.1rem)] font-extrabold">
            Política de <em className="serif-gold not-italic">privacidad</em>
          </h1>
        </div>
      </section>

      <section
        data-character-pose="reading"
        data-character-theme="light"
        data-character-tip="Leyendo..."
        className="bg-[#F7F7F9] py-16 text-[#0A0A0E]"
      >
        <div className="container mx-auto max-w-3xl px-5">
          <article className="space-y-5 rounded-3xl border border-black/10 bg-white p-6 text-sm leading-relaxed text-[#43434D] shadow-sm sm:p-10 sm:text-base">
            <p>
              En <strong className="text-[#0A0A0E]">{MM_DATA.brand.name}</strong> (operado
              legalmente por <strong className="text-[#0A0A0E]">{MM_DATA.brand.legalName}</strong>)
              valoramos la confidencialidad de tus manuscritos, tu proyecto editorial y tus datos
              personales.
            </p>

            <h2 className="pt-3 font-display text-xl font-bold text-[#0A0A0E]">
              1. Identidad y domicilio del responsable
            </h2>
            <p>
              <strong className="text-[#0A0A0E]">{MM_DATA.brand.legalName}</strong>, titular y
              operadora de <strong className="text-[#0A0A0E]">{MM_DATA.brand.name}</strong>, con
              domicilio en {MM_DATA.contact.address}, es la persona moral responsable del tratamiento
              de sus datos personales conforme a la Ley Federal de Protección de Datos Personales en
              Posesión de los Particulares (LFPDPPP) en México y estándares internacionales
              equivalentes.
            </p>

            <h2 className="pt-3 font-display text-xl font-bold text-[#0A0A0E]">
              2. Datos personales que recabamos
            </h2>
            <p>Según el servicio editorial solicitado, podremos recabar:</p>
            <ul className="list-disc space-y-1.5 pl-6">
              <li>Nombre completo y datos de contacto (teléfono, WhatsApp, correo electrónico, ciudad, país y domicilio de entrega).</li>
              <li>Información relacionada con su obra (manuscritos, sinopsis, diagnóstico de autor, semblanza y fotografía de autor).</li>
              <li>
                Datos fiscales para facturación CFDI (RFC, razón social o nombre fiscal, código
                postal fiscal, régimen fiscal, uso de CFDI y Constancia de Situación Fiscal en PDF,
                con solicitud obligatoria {MM_DATA.brand.invoiceCutoff}), así como datos contractuales
                o bancarios cuando aplique un contrato de edición o participación comercial.
              </li>
            </ul>

            <h2 className="pt-3 font-display text-xl font-bold text-[#0A0A0E]">
              3. Finalidades del tratamiento
            </h2>
            <p>
              <strong className="text-[#0A0A0E]">Finalidades primarias:</strong> evaluación de
              manuscritos y propuestas editoriales; gestión de la relación contractual con autores y
              coautores; edición, publicación, promoción y distribución de obras; realización de pagos
              o facturación aplicable.
            </p>
            <p>
              <strong className="text-[#0A0A0E]">Finalidades secundarias:</strong> envío de
              comunicaciones y boletines sobre Mentes Maestras Editorial, estadísticas internas y
              convocatorias de eventos literarios.
            </p>

            <h2 className="pt-3 font-display text-xl font-bold text-[#0A0A0E]">
              4. Formularios del sitio, almacenamiento en CRM, localStorage y cookies
            </h2>
            <p>
              Los registros de perfilamiento de autor, postulación a coautorías («100 Mujeres
              Cambiando el Mundo», colecciones temáticas), diagnóstico editorial, descarga de guías
              gratuitas («Código Cien») y contacto directo se gestionan mediante los formularios
              integrados en nuestro sitio web y se resguardan en nuestra infraestructura editorial y
              sistema CRM propio (<strong className="text-[#0A0A0E]">crm.mentesmaestraseditorial.com</strong>),
              junto con la fecha y versión legal de consentimiento otorgado.
            </p>
            <p>
              Asimismo, el sitio utiliza almacenamiento local en tu navegador (<code className="rounded bg-black/5 px-1.5 py-0.5 text-xs">localStorage</code>:
              {" "}diagnóstico editorial, lista de pedido, preferencias de consentimiento <code className="rounded bg-black/5 px-1.5 py-0.5 text-xs">mm_consent_v1</code> y cola de respaldo de formularios) sin rastreo publicitario invasivo. Puedes gestionar o aceptar únicamente almacenamiento esencial en el aviso del sitio o desde la configuración de tu navegador.
            </p>

            <h2 className="pt-3 font-display text-xl font-bold text-[#0A0A0E]">
              5. Transferencia de datos personales
            </h2>
            <p>
              Sus datos podrán compartirse únicamente en la medida estrictamente necesaria con
              proveedores de infraestructura tecnológica y CRM editorial, distribuidores, librerías,
              plataformas editoriales (como Amazon), empresas de mensajería para entrega de
              ejemplares, proveedores autorizados de certificación fiscal (PAC/SAT para emisión de
              CFDI por {MM_DATA.brand.legalName}), entidades financieras y autoridades competentes
              cuando lo exija la ley.
            </p>

            <h2 className="pt-3 font-display text-xl font-bold text-[#0A0A0E]">
              6. Derechos ARCO (LFPDPPP) y protección internacional (RGPD / GDPR)
            </h2>
            <p>
              Puede ejercer sus derechos de <strong className="text-[#0A0A0E]">Acceso, Rectificación, Cancelación y Oposición (ARCO)</strong>, así como revocar su consentimiento para finalidades secundarias, enviando una solicitud por escrito a{" "}
              <a href={`mailto:${MM_DATA.contact.emailAlt}`} className="underline text-[#0A0A0E]">
                {MM_DATA.contact.emailAlt}
              </a>{" "}
              o con copia a{" "}
              <a href={`mailto:${MM_DATA.contact.email}`} className="underline text-[#0A0A0E]">
                {MM_DATA.contact.email}
              </a>
              , indicando nombre del titular, medio de respuesta, copia de identificación oficial
              vigente y descripción clara de los datos sobre los que solicita ejercer su derecho.
            </p>
            <p>
              <strong className="text-[#0A0A0E]">Plazos legales de respuesta (Art. 32 LFPDPPP):</strong>{" "}
              {MM_DATA.brand.legalName} comunicará la determinación adoptada dentro de un plazo
              máximo de <strong className="text-[#0A0A0E]">veinte (20) días hábiles</strong> contados
              desde la recepción de la solicitud completa; en caso de resultar procedente, se hará
              efectiva dentro de los <strong className="text-[#0A0A0E]">quince (15) días hábiles</strong>{" "}
              siguientes a la notificación de la respuesta.
            </p>
            <p>
              <strong className="text-[#0A0A0E]">Titulares en España / EEE, Latinoamérica y EE. UU.:</strong>{" "}
              cuando resulte aplicable conforme al Reglamento General de Protección de Datos (RGPD) o
              normativa equivalente, los titulares cuentan además con derecho a la limitación del
              tratamiento, supresión y portabilidad de sus datos mediante el mismo canal oficial.
            </p>

            <h2 className="pt-3 font-display text-xl font-bold text-[#0A0A0E]">
              7. Contacto del responsable
            </h2>
            <p>
              Razón social responsable: <strong className="text-[#0A0A0E]">{MM_DATA.brand.legalName}</strong>{" "}
              ({MM_DATA.brand.name}) · Domicilio: {MM_DATA.contact.address}. Correo de atención
              comercial y CFDI:{" "}
              <a href={`mailto:${MM_DATA.contact.email}`} className="underline text-[#0A0A0E]">
                {MM_DATA.contact.email}
              </a>{" "}
              · Privacidad y ARCO:{" "}
              <a href={`mailto:${MM_DATA.contact.emailAlt}`} className="underline text-[#0A0A0E]">
                {MM_DATA.contact.emailAlt}
              </a>{" "}
              · Teléfono / WhatsApp: {MM_DATA.contact.whatsappDisplay}.
            </p>

            <h2 className="pt-3 font-display text-xl font-bold text-[#0A0A0E]">
              8. Modificaciones y actualizaciones al aviso de privacidad
            </h2>
            <p>
              Mentes Maestras Editorial se reserva el derecho de modificar, actualizar, ampliar o
              sustituir el presente Aviso de Privacidad en cualquier momento y cuando lo considere
              necesario para reflejar cambios normativos, operativos o comerciales. Cualquier
              actualización entrará en vigor a partir de su publicación en{" "}
              <Link to="/privacidad" className="underline text-[#0A0A0E]">
                /privacidad
              </Link>
              , implicando el uso continuado del sitio su aceptación expresa.
            </p>

            <div className="flex flex-wrap gap-3 pt-6">
              <MagneticButton to="/" variant="primary" size="sm">
                Regresar al inicio
              </MagneticButton>
              <MagneticButton to="/terminos" variant="outline" size="sm">
                Ver Términos y Condiciones
              </MagneticButton>
              <MagneticButton to="/reembolsos" variant="outline" size="sm">
                Ver Política de Reembolso
              </MagneticButton>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
