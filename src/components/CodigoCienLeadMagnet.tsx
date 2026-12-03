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
      data-character-pose="reading"
      data-character-theme="dark"
      data-character-tip="Leyendo..."
      className="editorial-grain border-b border-white/10 bg-[#070709] py-24 text-white sm:py-28"
    >
      <div className="container mx-auto max-w-[1200px] px-5">
        <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr]">
          {/* Izquierda: Presentación editorial de lujo + 4 claves reales del PDF */}
          <ScrollReveal>
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-white/5 px-3.5 py-1 font-mono text-[0.68rem] font-bold uppercase tracking-[0.16em] text-[#E5C45E]">
                Lead Magnet Gratuito · Guía digital de 18 páginas
              </span>

              <h2 className="mt-4 font-display text-[clamp(2rem,3.8vw,3.1rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-white">
                Código Cien:{" "}
                <span className="bg-gradient-to-r from-[#C6972C] via-[#F2D98D] to-[#C6972C] bg-clip-text font-light italic text-transparent">
                  Un Vendedor 24/7.
                </span>
              </h2>

              <p className="mt-3.5 max-w-xl text-base leading-relaxed text-white/75">
                Antes de postularte, descarga gratis el sistema estratégico para atraer clientes de
                alto ticket con un libro colaborativo que trabaja por ti todo el año.
              </p>

              {/* Portada real + cita literal de la página 3 */}
              <div className="mt-7 flex flex-col gap-5 rounded-3xl border border-[#D4AF37]/30 bg-[#0E0E13] p-5 sm:flex-row sm:items-center sm:p-6">
                <img
                  src="/assets/img/covers/codigo-cien.webp"
                  alt="Portada de Código Cien: Un vendedor 24/7 por Mentes Maestras Editorial"
                  loading="lazy"
                  className="mx-auto w-32 shrink-0 rounded-2xl border border-white/15 object-cover shadow-[0_24px_50px_rgba(0,0,0,0.65)] sm:mx-0 sm:w-36"
                />
                <blockquote className="text-left">
                  <p className="font-editorial text-lg italic leading-relaxed text-white/92 sm:text-xl">
                    “Un libro no es solo tinta sobre papel; es el eco de tu voz trabajando por ti en
                    habitaciones a las que aún no has entrado.”
                  </p>
                  <footer className="mt-2.5 font-mono text-[0.7rem] uppercase tracking-[0.12em] text-[#E5C45E]/80">
                    Extracto oficial · Código Cien ({MM_DATA.brand.name})
                  </footer>
                </blockquote>
              </div>

              {/* 4 claves reales del PDF */}
              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                {CODIGO_KEYS.map((item) => (
                  <div
                    key={item.num}
                    className="rounded-2xl border border-white/10 bg-[#0E0E13]/85 p-4 transition-colors hover:border-[#D4AF37]/40"
                  >
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-[#E5C45E]">{item.num}</span>
                      <span className="h-px flex-1 bg-white/10" aria-hidden="true" />
                    </div>
                    <h3 className="mt-2 font-display text-sm font-bold leading-snug text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-white/68">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Derecha: Puerta de captura premium en blanco puro */}
          <ScrollReveal delay={0.08}>
            <div className="overflow-hidden rounded-3xl border border-[#D4AF37]/45 bg-white p-7 text-[#0A0A0E] shadow-[0_32px_90px_rgba(0,0,0,0.45)] sm:p-9">
              {unlocked ? (
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/50 bg-[#F3F3F5] px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-[#9E7316]">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    Descarga liberada
                  </span>

                  <h3 className="mt-4 font-display text-2xl font-extrabold text-[#0A0A0E]">
                    ¡Lista, {fullName.trim()}! Tu guía «Código Cien» ya está desbloqueada.
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#43434D]">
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
                      <ArrowDownToLine className="h-4 w-4" aria-hidden="true" />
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
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Enviar mis datos por WhatsApp ↗
                    </MagneticButton>
                  </div>

                  <button
                    type="button"
                    onClick={() => setUnlocked(false)}
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#6C6C78] transition-colors hover:text-[#0A0A0E]"
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                    Corregir correo o datos de registro
                  </button>
                </div>
              ) : (
                <form onSubmit={handleUnlock} noValidate>
                  <div className="flex items-center justify-between gap-2 border-b border-black/10 pb-4">
                    <span className="inline-flex items-center gap-2 font-mono text-[0.68rem] font-bold uppercase tracking-[0.14em] text-[#43434D]">
                      <BookOpenCheck className="h-4 w-4 text-[#0A0A0E]" aria-hidden="true" />
                      Acceso inmediato · 0 MXN
                    </span>
                    <span className="rounded-full bg-[#F3F3F5] px-2.5 py-0.5 font-mono text-[0.65rem] font-bold text-[#0A0A0E]">
                      18 págs · PDF
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-extrabold leading-tight text-[#0A0A0E]">
                    Descarga gratis «Código Cien» y domina el método antes de postularte.
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#43434D]">
                    Ingresa tus datos para desbloquear el libro digital completo con la fórmula de
                    LinkedIn, prompts de IA y estructura de embudo QR.
                  </p>

                  <div className="mt-6 space-y-4">
                    <div>
                      <label htmlFor="cc-name" className="mb-1.5 block text-xs font-bold text-[#0A0A0E]">
                        Nombre completo *
                      </label>
                      <input
                        id="cc-name"
                        type="text"
                        required
                        placeholder="Ej. Ana Sofía Morales"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full rounded-xl border border-black/15 bg-white px-3.5 py-2.5 text-sm text-[#0A0A0E] placeholder:text-[#6C6C78] focus:border-[#0A0A0E] focus:outline-none focus:ring-2 focus:ring-[#0A0A0E]/15"
                      />
                    </div>

                    <div>
                      <label htmlFor="cc-email" className="mb-1.5 block text-xs font-bold text-[#0A0A0E]">
                        Correo electrónico *
                      </label>
                      <input
                        id="cc-email"
                        type="email"
                        required
                        placeholder="tu@correo.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full rounded-xl border border-black/15 bg-white px-3.5 py-2.5 text-sm text-[#0A0A0E] placeholder:text-[#6C6C78] focus:border-[#0A0A0E] focus:outline-none focus:ring-2 focus:ring-[#0A0A0E]/15"
                      />
                    </div>

                    <div>
                      <label htmlFor="cc-wa" className="mb-1.5 block text-xs font-bold text-[#0A0A0E]">
                        WhatsApp *
                      </label>
                      <input
                        id="cc-wa"
                        type="tel"
                        required
                        placeholder="+52 55 0000 0000"
                        value={whatsapp}
                        onChange={(e) => setWhatsapp(e.target.value)}
                        className="w-full rounded-xl border border-black/15 bg-white px-3.5 py-2.5 text-sm text-[#0A0A0E] placeholder:text-[#6C6C78] focus:border-[#0A0A0E] focus:outline-none focus:ring-2 focus:ring-[#0A0A0E]/15"
                      />
                    </div>

                    <label className="flex cursor-pointer items-start gap-2.5 pt-1 text-xs text-[#43434D]">
                      <input
                        type="checkbox"
                        checked={accepted}
                        onChange={(e) => setAccepted(e.target.checked)}
                        required
                        className="mt-0.5 h-4 w-4 accent-[#0A0A0E]"
                      />
                      <span>
                        Acepto la{" "}
                        <Link to="/privacidad" className="font-semibold text-[#0A0A0E] underline">
                          Política de Privacidad
                        </Link>{" "}
                        y los{" "}
                        <Link to="/terminos" className="font-semibold text-[#0A0A0E] underline">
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
                      className="mt-4 rounded-xl border border-[#0A0A0E]/20 bg-[#F3F3F5] px-3.5 py-2.5 text-xs font-bold text-[#0A0A0E]"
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
