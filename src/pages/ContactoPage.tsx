import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, MapPin, MessageCircle, ShieldCheck } from "lucide-react";
import { MM_DATA, type FaqItem } from "@/data/editorialData";
import { submitEditorialLead } from "@/lib/leadCapture";
import { validEmail, waLink } from "@/lib/utils";
import { useCienMujeresModal } from "@/context/CienMujeresModalContext";
import { AuthorProfileForm } from "@/components/AuthorProfileForm";
import { FaqSection } from "@/components/FaqSection";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { NotchedProjectCard } from "@/components/ui/notched-project-card";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const CONTACT_PATHS = [
  {
    badge: "01 · Sello Editorial",
    title: "Publicación individual de autoría propia",
    description:
      "Acompañamiento completo en 5 fases: desde el mapa de capítulos y la corrección profesional hasta portada, maquetación y lanzamiento.",
    image: "/assets/img/sello-craft.webp",
    imageAlt: "Libro abierto de papel algodón con encuadernación artesanal en lino negro",
    tags: ["Libro Propio", "5 Fases"],
    to: "/sello-editorial",
  },
  {
    badge: "02 · Coautorías",
    title: "7 colecciones colaborativas y 100 Mujeres",
    description:
      "Suma tu capítulo junto a especialistas de tu industria, comparte producción y multiplica el alcance desde el primer lanzamiento.",
    image: "/assets/img/cm-organic-wave.webp",
    imageAlt: "Líderes dialogando en sesión editorial colaborativa de Mentes Maestras",
    tags: ["Coautoría", "Comunidad"],
    to: "/se-autor",
  },
  {
    badge: "03 · Catálogo y Pedidos",
    title: "Ejemplares físicos, Amazon y lotes corporativos",
    description:
      "Adquiere títulos publicados, solicita paquetes impresos para eventos o conoce los próximos lanzamientos de la casa editorial.",
    image: "/assets/img/impact-consulting.webp",
    imageAlt: "Escritorio editorial minimalista con libro de pasta dura y pluma",
    tags: ["Catálogo", "Empresas"],
    to: "/catalogo",
  },
] as const;

const CONTACT_FAQS: FaqItem[] = [
  {
    q: "¿Atienden autores fuera de Querétaro o fuera de México?",
    a: "Sí. Aunque nuestra sede está en Ciudad Corregidora, Querétaro, trabajamos de forma 100% digital con autores, especialistas y coautores en toda la República Mexicana, Latinoamérica, Estados Unidos y España.",
  },
  {
    q: "¿Cuánto tardan en responder por WhatsApp o correo electrónico?",
    a: "Nuestro equipo editorial atiende mensajes directos de lunes a viernes en horario de la Ciudad de México, respondiendo normalmente en menos de 24 horas hábiles.",
  },
  {
    q: "¿Puedo solicitar cotización de lotes impresos para conferencias o empresas?",
    a: "Sí. Puedes armar tu lista desde /catalogo o escribirnos directamente por WhatsApp indicando el título y volumen estimado para preparar tu cotización preferencial.",
  },
  {
    q: "¿Dónde consulto los términos legales, política de no reembolso y derechos ARCO?",
    a: `Puedes revisar el marco íntegro en /terminos y /reembolsos, así como nuestro aviso de privacidad en /privacidad o enviando tu solicitud ARCO directamente a ${MM_DATA.contact.emailAlt}.`,
  },
];

export function ContactoPage() {
  const { openModal } = useCienMujeresModal();

  const [nlEmail, setNlEmail] = useState("");
  const [nlError, setNlError] = useState("");
  const [nlMailto, setNlMailto] = useState<string | null>(null);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const em = nlEmail.trim();
    if (!validEmail(em)) {
      setNlError("Ingresa un correo electrónico válido para suscribirte.");
      setNlMailto(null);
      return;
    }
    setNlError("");
    submitEditorialLead({
      source: "contacto-newsletter",
      email: em,
    });
    const subMail = `mailto:${MM_DATA.contact.email}?subject=${encodeURIComponent(
      "Suscripción al Newsletter Editorial",
    )}&body=${encodeURIComponent("Quiero recibir el newsletter semanal de Mentes Maestras Editorial en: " + em)}`;
    setNlMailto(subMail);
    setNlEmail("");
  };

  const waDirectMsg =
    "Hola, me gustaría recibir información sobre Mentes Maestras Editorial y conversar sobre mi proyecto de libro.";

  return (
    <>
      {/* 1. HERO EDITORIAL OSCURO */}
      <section className="border-b border-white/[0.08] bg-[#0C0B0A] py-20 text-white sm:py-24">
        <div className="container mx-auto max-w-[1200px] px-5">
          <ScrollReveal>
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
              <div className="max-w-3xl">
                <nav
                  className="mb-4 flex items-center gap-2 font-mono text-xs text-[#9C968D]"
                  aria-label="Ruta de navegación"
                >
                  <Link to="/" className="hover:text-[#FCF200]">
                    Inicio
                  </Link>
                  <span>/</span>
                  <span className="text-white">Contacto y Nosotros</span>
                </nav>

                <span className="inline-flex items-center gap-2 rounded-md border border-white/[0.12] bg-[#171615] px-2.5 py-1 font-mono text-xs font-medium text-[#FCF200]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FCF200]" aria-hidden="true" />
                  Nosotros y atención editorial · Querétaro, México
                </span>

                <h1 className="mt-5 font-display text-[clamp(2.15rem,4.4vw,3.65rem)] font-medium leading-[1.06] tracking-[-0.025em] text-white">
                  Damos vida a visiones y construimos{" "}
                  <span className="text-[#FCF200]">legados literarios</span>
                </h1>

                <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#C8C3B9]">
                  Nacimos convencidos de que cada autor tiene una voz valiosa. Hoy acompañamos a
                  líderes, especialistas y creadores en Latinoamérica a convertir su historia en
                  libros que posicionan autoridad y conectan con los lectores.
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-3">
                <MagneticButton
                  href={waLink(waDirectMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="gold"
                  size="md"
                >
                  Escribir por WhatsApp ↗
                </MagneticButton>
                <MagneticButton
                  href="#canales-y-formularios"
                  variant="dark-outline"
                  size="md"
                >
                  Perfilar mi proyecto ↓
                </MagneticButton>
              </div>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-6 border-t border-white/[0.08] pt-8 sm:grid-cols-4">
              <div className="flex flex-col">
                <span className="font-mono text-xs text-[#9C968D]">
                  WhatsApp editorial
                </span>
                <a
                  href={waLink(waDirectMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1.5 font-sans text-base font-medium tabular-nums text-white transition-colors hover:text-[#FCF200] sm:text-lg"
                >
                  {MM_DATA.contact.whatsappDisplay}
                </a>
              </div>
              <div className="flex flex-col">
                <span className="font-mono text-xs text-[#9C968D]">
                  Correo principal
                </span>
                <a
                  href={`mailto:${MM_DATA.contact.email}`}
                  className="mt-1.5 break-all font-sans text-sm font-medium text-white transition-colors hover:text-[#FCF200] sm:text-base"
                >
                  {MM_DATA.contact.email}
                </a>
              </div>
              <div className="flex flex-col">
                <span className="font-mono text-xs text-[#9C968D]">
                  Sede editorial
                </span>
                <span className="mt-1.5 font-sans text-base font-medium text-white sm:text-lg">
                  Corregidora, Querétaro · MX
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-mono text-xs text-[#9C968D]">
                  Cobertura
                </span>
                <span className="mt-1.5 font-sans text-base font-medium text-white sm:text-lg">
                  México, Latam, EE. UU. y España
                </span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 2. MANIFIESTO EDITORIAL Y FORMAS DE TRABAJAR JUNTOS */}
      <section className="bg-white py-24 text-[#161513] sm:py-28">
        <div className="container mx-auto max-w-[1200px] px-5">
          <div className="grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr]">
            <ScrollReveal>
              <span className="mb-2 inline-flex items-center gap-2 font-mono text-xs font-medium text-[#161513]">
                <span className="h-px w-6 bg-[#161513]" aria-hidden="true" />
                Nuestra historia
              </span>
              <h2 className="mt-2 font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-medium leading-[1.08] tracking-[-0.02em]">
                Un refugio para mentes excepcionales que inspiran y conectan
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#55514B] sm:text-base">
                En Mentes Maestras existe un sueño compartido por amantes de la literatura:
                construir un espacio donde los sueños literarios tomen forma profesional y donde los
                autores no solo publiquen un libro, sino que se posicionen como figuras de autoridad
                en su industria.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#55514B] sm:text-base">
                A medida que crecimos, nuestro compromiso con la autenticidad y la calidad se
                volvió nuestro sello distintivo. Buscamos mentes brillantes dispuestas a compartir
                conocimiento, emocionar y dejar huella.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.08}>
              <div className="relative rounded-2xl border border-white/[0.08] bg-[#0C0B0A] p-8 text-white sm:p-10">
                <div className="border-l-2 border-[#FCF200] pl-5">
                  <blockquote className="font-editorial text-2xl font-medium leading-snug text-white sm:text-[1.75rem]">
                    “Una historia funciona cuando contiene bombas de tiempo dispuestas a estallar en
                    la próxima página.”
                  </blockquote>
                  <cite className="mt-5 block font-mono text-xs not-italic text-[#FCF200]">
                    — Gordon R. Dickson
                  </cite>
                </div>
                <img
                  src="/assets/img/sello-mm.png"
                  alt="Emblema oficial de Mentes Maestras Editorial"
                  className="pointer-events-none absolute bottom-5 right-6 h-12 w-12 object-contain opacity-80"
                />
              </div>
            </ScrollReveal>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {CONTACT_PATHS.map((card, idx) => (
              <ScrollReveal key={card.badge} delay={idx * 0.06}>
                <NotchedProjectCard
                  to={card.to}
                  title={card.title}
                  description={card.description}
                  image={card.image}
                  imageAlt={card.imageAlt}
                  badge={card.badge}
                  tags={[...card.tags]}
                  surfaceColor="#ffffff"
                  theme="light"
                />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. CANALES DIRECTOS, NEWSLETTER Y PERFILAMIENTO */}
      <section
        id="canales-y-formularios"
        className="border-t border-black/[0.08] bg-[#F7F5F0] py-24 text-[#161513] sm:py-28"
      >
        <div className="container mx-auto max-w-[1200px] px-5">
          <div className="grid items-start gap-10 lg:grid-cols-[0.84fr_1.16fr]">
            <ScrollReveal>
              <div className="space-y-7">
                <div>
                  <span className="mb-2 inline-flex items-center gap-2 font-mono text-xs font-medium text-[#161513]">
                    <span className="h-px w-6 bg-[#161513]" aria-hidden="true" />
                    Canales directos unificados
                  </span>
                  <h2 className="mt-2 font-display text-[clamp(1.8rem,3.1vw,2.5rem)] font-medium leading-[1.08] tracking-[-0.02em]">
                    Habla con nuestro equipo editorial
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#55514B] sm:text-base">
                    Atendemos consultas de publicación individual, postulaciones a libros
                    colaborativos y pedidos de catálogo.
                  </p>

                  <ul className="mt-6 space-y-3.5 text-sm">
                    <li className="flex items-start gap-3.5 rounded-2xl border border-black/[0.08] bg-white p-4 transition-colors hover:border-black/25">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F7F5F0] text-[#161513]">
                        <MessageCircle className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <small className="block font-mono text-xs text-[#736E66]">
                          WhatsApp editorial
                        </small>
                        <a
                          href={waLink(waDirectMsg)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-0.5 inline-block font-medium tabular-nums text-[#161513] underline-offset-4 hover:underline"
                        >
                          {MM_DATA.contact.whatsappDisplay}
                        </a>
                      </div>
                    </li>

                    <li className="flex items-start gap-3.5 rounded-2xl border border-black/[0.08] bg-white p-4 transition-colors hover:border-black/25">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F7F5F0] text-[#161513]">
                        <Mail className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <small className="block font-mono text-xs text-[#736E66]">
                          Correo principal
                        </small>
                        <a
                          href={`mailto:${MM_DATA.contact.email}`}
                          className="mt-0.5 inline-block break-all font-medium text-[#161513] underline-offset-4 hover:underline"
                        >
                          {MM_DATA.contact.email}
                        </a>
                      </div>
                    </li>

                    <li className="flex items-start gap-3.5 rounded-2xl border border-black/[0.08] bg-white p-4 transition-colors hover:border-black/25">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F7F5F0] text-[#161513]">
                        <ShieldCheck className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <small className="block font-mono text-xs text-[#736E66]">
                          Privacidad y derechos ARCO
                        </small>
                        <a
                          href={`mailto:${MM_DATA.contact.emailAlt}`}
                          className="mt-0.5 inline-block break-all font-medium text-[#161513] underline-offset-4 hover:underline"
                        >
                          {MM_DATA.contact.emailAlt}
                        </a>
                      </div>
                    </li>

                    <li className="flex items-start gap-3.5 rounded-2xl border border-black/[0.08] bg-white p-4 transition-colors hover:border-black/25">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F7F5F0] text-[#161513]">
                        <MapPin className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <small className="block font-mono text-xs text-[#736E66]">
                          Oficinas
                        </small>
                        <span className="mt-0.5 block text-[#55514B]">
                          {MM_DATA.contact.address}.
                        </span>
                      </div>
                    </li>
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2.5">
                    <MagneticButton onClick={openModal} variant="luxury-gold" size="sm">
                      Postularme a 100 Mujeres →
                    </MagneticButton>
                    <MagneticButton
                      to="/se-autor"
                      variant="outline"
                      size="sm"
                      className="bg-white"
                    >
                      Explorar las 7 colecciones →
                    </MagneticButton>
                    <MagneticButton
                      href={MM_DATA.contact.social.linkedinFounder}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="outline"
                      size="sm"
                      className="bg-white"
                    >
                      LinkedIn Dirección Editorial ↗
                    </MagneticButton>
                  </div>
                </div>

                {/* Newsletter Editorial */}
                <form
                  onSubmit={handleNewsletterSubmit}
                  noValidate
                  className="rounded-2xl border border-white/[0.08] bg-[#0C0B0A] p-6 text-white sm:p-7"
                >
                  <span className="font-mono text-xs font-medium text-[#FCF200]">
                    Newsletter editorial
                  </span>
                  <h3 className="mt-1.5 font-sans text-lg font-medium text-white">
                    Novedades, convocatorias y tips para autores
                  </h3>
                  <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
                    <label htmlFor="nl-email" className="sr-only">
                      Correo electrónico para newsletter
                    </label>
                    <input
                      id="nl-email"
                      type="email"
                      value={nlEmail}
                      onChange={(e) => setNlEmail(e.target.value)}
                      placeholder="tu@correo.com"
                      className="flex-1 rounded-lg border border-white/[0.1] bg-[#171615] px-4 py-2.5 text-sm text-white placeholder:text-[#9C968D] focus:border-[#FCF200] focus:outline-none"
                    />
                    <MagneticButton type="submit" variant="gold" size="sm">
                      Suscribirme
                    </MagneticButton>
                  </div>
                  {nlError && (
                    <p role="status" className="mt-2.5 text-xs font-medium text-[#FCF200]">
                      {nlError}
                    </p>
                  )}
                  {nlMailto && (
                    <p role="status" className="mt-2.5 text-xs text-[#EDEAE2]">
                      Correo validado.{" "}
                      <a href={nlMailto} className="font-medium text-[#FCF200] underline">
                        Confirmar alta por correo →
                      </a>
                    </p>
                  )}
                </form>
              </div>
            </ScrollReveal>

            {/* Panel derecho: Perfilamiento para Autores Nuevos */}
            <ScrollReveal delay={0.08}>
              <AuthorProfileForm />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 4. PREGUNTAS FRECUENTES DE ATENCIÓN EDITORIAL */}
      <FaqSection
        id="preguntas-contacto"
        eyebrow="Atención al autor"
        heading="Preguntas frecuentes de contacto y asesoría"
        subtitle="Información clara sobre tiempos de respuesta, cobertura internacional, cotizaciones y marco legal."
        items={CONTACT_FAQS}
      />

      {/* 5. CIERRE OSCURO UNIFICADO */}
      <section className="border-t border-white/[0.08] bg-[#0C0B0A] py-24 text-white sm:py-28">
        <div className="container mx-auto max-w-3xl px-5 text-center">
          <ScrollReveal>
            <span className="font-mono text-xs font-medium text-[#FCF200]">
              Atención rápida
            </span>
            <h2 className="mt-3 font-display text-[clamp(1.95rem,4vw,3.1rem)] font-medium leading-[1.08] tracking-[-0.02em]">
              ¿Prefieres recibir una ruta recomendada en{" "}
              <span className="text-[#FCF200]">60 segundos</span>?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-base text-[#C8C3B9]">
              Responde 4 preguntas rápidas para conocer si te conviene libro individual o coautoría,
              o habla directamente con nuestro equipo editorial.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3.5">
              <MagneticButton to="/diagnostico" variant="gold" size="lg">
                Ir al Diagnóstico Editorial →
              </MagneticButton>
              <MagneticButton to="/catalogo" variant="dark-outline" size="lg">
                Explorar el catálogo
              </MagneticButton>
              <MagneticButton
                href={waLink(waDirectMsg)}
                target="_blank"
                rel="noopener noreferrer"
                variant="dark-outline"
                size="lg"
              >
                WhatsApp ↗
              </MagneticButton>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
