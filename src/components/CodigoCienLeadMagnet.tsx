import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDownToLine, BookOpenCheck, Check, MessageCircle, RotateCcw } from "lucide-react";
import { MM_DATA } from "@/data/editorialData";
import { useCienMujeresModal } from "@/context/CienMujeresModalContext";
import { submitEditorialLead } from "@/lib/leadCapture";
import { validEmail, waLink } from "@/lib/utils";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const CODIGO_KEYS = [
  {
    num: "01",
    title: "Autoridad por Asociación y La Ola Orgánica",
    desc: "Cómo 100 líderes publicando en sintonía rompen el algoritmo en LinkedIn e Instagram sin quemar capital en anuncios.",
  },
  {
    num: "02",
    title: "El Embudo Impreso (Código QR en tu capítulo)",
    desc: "Convierte tu historia impresa y digital en una landing page que dirige lectores directos a tu agenda de consultoría High-Ticket.",
  },
  {
    num: "03",
    title: "El Truco de los 5 Segundos + «Acerca de» con IA",
    desc: "Fórmula exacta para titular, banner y destacados de LinkedIn que transforma visitas curiosas en llamadas calificadas.",
  },
  {
    num: "04",
    title: "Extractor de Cliente Ideal + Motor de 15 Minutos",
    desc: "Prompts listos de IA para detectar los 10 dolores que tu cliente busca de madrugada y generar contenido de autoridad sin bloqueo.",
  },
] as const;

const PDF_URL = "/assets/docs/codigo-cien.pdf";

export function CodigoCienLeadMagnet() {
  const { openModal } = useCienMujeresModal();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [accepted, setAccepted] = useState(false);
  const [error, setError] = useState("");
  const [unlocked, setUnlocked] = useState(false);

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (fullName.trim().length < 2) {
      setError("Escribe tu nombre completo para liberar la guía gratuita.");
      return;
    }
    if (!validEmail(email.trim())) {
      setError("Ingresa un correo electrónico válido.");
      return;
    }
    if (whatsapp.trim().length < 7) {
      setError("Ingresa tu WhatsApp para enviarte también recursos complementarios.");
      return;
    }
    if (!accepted) {
      setError("Acepta la Política de Privacidad y Términos para descargar el PDF.");
      return;
    }

    setError("");
    setUnlocked(true);
    submitEditorialLead({
      source: "codigo-cien",
      fullName: fullName.trim(),
      email: email.trim(),
      whatsapp: whatsapp.trim(),
      meta: { asset: "codigo-cien.pdf" },
    });

    // Dispara automáticamente la descarga directa del lead magnet real
    const anchor = document.createElement("a");
    anchor.href = PDF_URL;
    anchor.download = "Codigo-Cien-Mentes-Maestras.pdf";
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  const waLeadMessage = [
    "Hola Mentes Maestras Editorial, descargué la guía gratuita «Código Cien» y me interesa postularme a '100 Mujeres Cambiando el Mundo':",
    `• Nombre: ${fullName.trim()}`,
    `• Correo: ${email.trim()}`,
    `• WhatsApp: ${whatsapp.trim()}`,
  ].join("\n");

  return (
    <section
      id="codigo-cien"
      className="border-b border-white/[0.08] bg-[#0C0B0A] py-20 text-[#F3F1EC] sm:py-24"
    >
      <div className="container mx-auto max-w-[1200px] px-5">
        <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr]">
          {/* Izquierda: Presentación editorial de lujo + 4 claves reales del PDF */}
          <ScrollReveal>
            <div>
              <span className="inline-flex items-center gap-2 font-mono text-xs font-medium text-[#E5C45E]">
                <span className="h-px w-5 bg-[#D4AF37]" aria-hidden="true" />
                Recurso gratuito · Guía digital de 18 páginas
              </span>

              <h2 className="mt-4 font-display text-[clamp(2rem,3.8vw,3.1rem)] font-medium leading-[1.06] tracking-[-0.025em] text-[#F3F1EC]">
                Código Cien:{" "}
                <span className="text-[#E5C45E]">
                  Un vendedor 24/7
                </span>
              </h2>

              <p className="mt-3.5 max-w-xl text-base leading-relaxed text-[#ABA69D]">
                Antes de postularte, descarga gratis el sistema estratégico para atraer clientes de
                alto ticket con un libro colaborativo que trabaja por ti todo el año.
              </p>

              {/* Portada real + cita literal de la página 3 */}
              <div className="mt-7 flex flex-col gap-5 rounded-2xl border border-[#D4AF37]/30 bg-[#171615] p-5 sm:flex-row sm:items-center sm:p-6">
                <img
                  src="/assets/img/covers/codigo-cien.webp"
                  alt="Portada de Código Cien: Un vendedor 24/7 por Mentes Maestras Editorial"
                  loading="lazy"
                  className="mx-auto w-32 shrink-0 rounded-xl border border-white/[0.12] object-cover shadow-[0_16px_36px_rgba(0,0,0,0.5)] sm:mx-0 sm:w-36"
                />
                <blockquote className="text-left">
                  <p className="font-editorial text-lg leading-relaxed text-[#F3F1EC] sm:text-xl">
                    “Un libro no es solo tinta sobre papel; es el eco de tu voz trabajando por ti en
                    habitaciones a las que aún no has entrado.”
                  </p>
                  <footer className="mt-2.5 font-mono text-xs text-[#E5C45E]">
                    Extracto oficial · Código Cien ({MM_DATA.brand.name})
                  </footer>
                </blockquote>
              </div>

              {/* 4 claves reales del PDF */}
              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                {CODIGO_KEYS.map((item) => (
                  <div
                    key={item.num}
                    className="rounded-2xl border border-white/[0.08] bg-[#171615] p-4 transition-colors duration-150 hover:border-[#D4AF37]/40"
                  >
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-medium tabular-nums text-[#E5C45E]">{item.num}</span>
                      <span className="h-px flex-1 bg-white/[0.08]" aria-hidden="true" />
                    </div>
                    <h3 className="mt-2 font-sans text-sm font-medium leading-snug text-[#F3F1EC]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#ABA69D]">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Derecha: Puerta de captura en papel blanco puro */}
          <ScrollReveal delay={0.08}>
            <div className="overflow-hidden rounded-2xl border border-[#D4AF37]/45 bg-white p-7 text-[#161513] sm:p-9">
              {unlocked ? (
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-[#D4AF37]/40 bg-[#F7F5F0] px-2.5 py-1 font-mono text-xs font-medium text-[#8A6212]">
                    <Check className="h-3.5 w-3.5 stroke-[1.5]" aria-hidden="true" />
                    Descarga liberada
                  </span>

                  <h3 className="mt-4 font-display text-2xl font-medium text-[#161513]">
                    Lista, {fullName.trim()}: tu guía «Código Cien» ya está desbloqueada
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#55514B]">
                    Tu descarga comenzó automáticamente. Si deseas abrir el archivo de nuevo o
                    guardarlo en otro dispositivo, usa el botón directo abajo.
                  </p>

                  <div className="mt-6 flex flex-col gap-3">
                    <MagneticButton
                      href={PDF_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="primary"
                      size="lg"
                      className="w-full"
                    >
                      <ArrowDownToLine className="h-4 w-4 stroke-[1.5]" aria-hidden="true" />
                      Descargar «Código Cien» PDF ahora ↗
                    </MagneticButton>

                    <MagneticButton
                      onClick={openModal}
                      variant="luxury-gold"
                      size="lg"
                      className="w-full"
                    >
                      ¿Ya estás lista? Postularme como una de las 100 →
                    </MagneticButton>

                    <MagneticButton
                      href={waLink(waLeadMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="outline"
                      size="md"
                      className="w-full"
                    >
                      <MessageCircle className="h-4 w-4 stroke-[1.5]" aria-hidden="true" />
                      Enviar mis datos por WhatsApp ↗
                    </MagneticButton>
                  </div>

                  <button
                    type="button"
                    onClick={() => setUnlocked(false)}
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-[#736E66] transition-colors duration-150 hover:text-[#161513]"
                  >
                    <RotateCcw className="h-3.5 w-3.5 stroke-[1.5]" aria-hidden="true" />
                    Corregir correo o datos de registro
                  </button>
                </div>
              ) : (
                <form onSubmit={handleUnlock} noValidate>
                  <div className="flex items-center justify-between gap-2 border-b border-black/[0.08] pb-4">
                    <span className="inline-flex items-center gap-2 font-mono text-xs text-[#55514B]">
                      <BookOpenCheck className="h-4 w-4 stroke-[1.5] text-[#161513]" aria-hidden="true" />
                      Acceso inmediato · 0 MXN
                    </span>
                    <span className="rounded-md bg-[#F7F5F0] px-2.5 py-0.5 font-mono text-xs font-medium text-[#161513]">
                      18 págs · PDF
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-medium leading-tight text-[#161513]">
                    Descarga gratis «Código Cien» y domina el método antes de postularte
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#55514B]">
                    Ingresa tus datos para desbloquear el libro digital completo con la fórmula de
                    LinkedIn, prompts de IA y estructura de embudo QR.
                  </p>

                  <div className="mt-6 space-y-4">
                    <div>
                      <label htmlFor="cc-name" className="mb-1.5 block text-xs font-medium text-[#161513]">
                        Nombre completo *
                      </label>
                      <input
                        id="cc-name"
                        type="text"
                        required
                        placeholder="Ej. Ana Sofía Morales"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="h-11 w-full rounded-lg border border-black/[0.12] bg-[#F7F5F0] px-3.5 text-sm text-[#161513] placeholder:text-[#736E66] transition-colors duration-150 focus:border-[#161513] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="cc-email" className="mb-1.5 block text-xs font-medium text-[#161513]">
                        Correo electrónico *
                      </label>
                      <input
                        id="cc-email"
                        type="email"
                        required
                        placeholder="tu@correo.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="h-11 w-full rounded-lg border border-black/[0.12] bg-[#F7F5F0] px-3.5 text-sm text-[#161513] placeholder:text-[#736E66] transition-colors duration-150 focus:border-[#161513] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="cc-wa" className="mb-1.5 block text-xs font-medium text-[#161513]">
                        WhatsApp *
                      </label>
                      <input
                        id="cc-wa"
                        type="tel"
                        required
                        placeholder="+52 55 0000 0000"
                        value={whatsapp}
                        onChange={(e) => setWhatsapp(e.target.value)}
                        className="h-11 w-full rounded-lg border border-black/[0.12] bg-[#F7F5F0] px-3.5 text-sm text-[#161513] placeholder:text-[#736E66] transition-colors duration-150 focus:border-[#161513] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <label className="flex cursor-pointer items-start gap-2.5 pt-1 text-xs text-[#55514B]">
                      <input
                        type="checkbox"
                        checked={accepted}
                        onChange={(e) => setAccepted(e.target.checked)}
                        required
                        className="mt-0.5 h-4 w-4 accent-[#161513]"
                      />
                      <span>
                        Acepto la{" "}
                        <Link to="/privacidad" className="font-medium text-[#161513] underline">
                          Política de Privacidad
                        </Link>{" "}
                        y los{" "}
                        <Link to="/terminos" className="font-medium text-[#161513] underline">
                          Términos y Condiciones
                        </Link>{" "}
                        para recibir «Código Cien».
                      </span>
                    </label>
                  </div>

                  {error && (
                    <p
                      role="status"
                      aria-live="polite"
                      className="mt-4 rounded-lg border border-[#DC2626]/30 bg-[#DC2626]/5 px-3.5 py-2.5 text-xs font-medium text-[#DC2626]"
                    >
                      {error}
                    </p>
                  )}

                  <MagneticButton type="submit" variant="primary" size="lg" className="mt-6 w-full">
                    Desbloquear y descargar «Código Cien» (PDF) →
                  </MagneticButton>
                </form>
              )}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
