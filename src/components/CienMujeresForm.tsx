import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Check, Mail, MessageCircle, RotateCcw, X } from "lucide-react";
import { MM_DATA } from "@/data/editorialData";
import { submitEditorialLead } from "@/lib/leadCapture";
import { cn, validEmail, waLink } from "@/lib/utils";
import { MagneticButton } from "@/components/ui/MagneticButton";

const WRITING_EXPERIENCE = [
  { value: "Es mi primer libro", desc: "Nunca he publicado y quiero acompañamiento paso a paso." },
  { value: "Escribo artículos o ponencias", desc: "Ya comparto ideas en LinkedIn, medios o escenarios." },
  { value: "Ya he publicado antes", desc: "Busco sumarme al alcance colectivo de 100 voces." },
] as const;

const CHAPTER_STAGES = [
  { value: "Idea clara, necesito guía", desc: "Sé qué historia quiero contar y busco estructura." },
  { value: "Notas y vivencias reunidas", desc: "Tengo aprendizajes escritos listos para darles forma." },
  { value: "Borrador listo para pulir", desc: "Ya cuento con texto avanzado para revisión editorial." },
] as const;

const AVAILABILITY_OPTIONS = [
  "Lista para iniciar este mes",
  "En 1 a 2 meses",
  "Quiero ficha técnica e inversión",
] as const;

interface CienMujeresFormProps {
  className?: string;
  inModal?: boolean;
  onClose?: () => void;
}

export function CienMujeresForm({ className, inModal = false, onClose }: CienMujeresFormProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [cityCountry, setCityCountry] = useState("");
  const [leadershipRole, setLeadershipRole] = useState("");
  const [storyAngle, setStoryAngle] = useState("");
  const [writingExperience, setWritingExperience] = useState<string>("");
  const [chapterStage, setChapterStage] = useState<string>("");
  const [availability, setAvailability] = useState<string>("");
  const [privacy, setPrivacy] = useState(false);

  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (fullName.trim().length < 2) {
      setError("Escribe tu nombre completo para registrar tu postulación.");
      return;
    }
    if (!validEmail(email.trim())) {
      setError("Ingresa un correo electrónico válido.");
      return;
    }
    if (whatsapp.trim().length < 7) {
      setError("Ingresa tu número de WhatsApp para compartirte la ficha técnica.");
      return;
    }
    if (cityCountry.trim().length < 2) {
      setError("Indica tu ciudad y país de residencia.");
      return;
    }
    if (leadershipRole.trim().length < 2) {
      setError("Cuéntanos tu rol de liderazgo o trayectoria profesional.");
      return;
    }
    if (!writingExperience) {
      setError("Selecciona tu experiencia previa escribiendo.");
      return;
    }
    if (!chapterStage) {
      setError("Selecciona en qué etapa se encuentra tu capítulo.");
      return;
    }
    if (!availability) {
      setError("Indica cuándo te gustaría iniciar tu capítulo.");
      return;
    }
    if (storyAngle.trim().length < 10) {
      setError("Cuéntanos brevemente el mensaje o historia que deseas compartir en tu capítulo.");
      return;
    }
    if (!privacy) {
      setError("Acepta los Términos y Condiciones, Política de Reembolso y Privacidad antes de enviar tu postulación.");
      return;
    }

    setError("");
    setSubmitted(true);
    submitEditorialLead({
      source: "100-mujeres",
      fullName: fullName.trim(),
      email: email.trim(),
      whatsapp: whatsapp.trim(),
      cityCountry: cityCountry.trim(),
      meta: {
        leadershipRole: leadershipRole.trim(),
        writingExperience,
        chapterStage,
        availability,
        storyAngle: storyAngle.trim(),
      },
    });
  };

  const summaryMessage = [
    "Hola Mentes Maestras Editorial, me postulo como coautora para '100 Mujeres Cambiando el Mundo':",
    `• Nombre: ${fullName.trim()}`,
    `• Correo: ${email.trim()}`,
    `• WhatsApp: ${whatsapp.trim()}`,
    `• Ciudad / País: ${cityCountry.trim()}`,
    `• Rol / Liderazgo: ${leadershipRole.trim()}`,
    `• Experiencia escribiendo: ${writingExperience}`,
    `• Etapa del capítulo: ${chapterStage}`,
    `• Disponibilidad: ${availability}`,
    `• Historia / Mensaje central: ${storyAngle.trim()}`,
  ].join("\n");

  const mailtoHref = `mailto:${MM_DATA.contact.email}?subject=${encodeURIComponent(
    `Postulación 100 Mujeres Cambiando el Mundo: ${fullName.trim()}`
  )}&body=${encodeURIComponent(summaryMessage)}`;

  if (submitted) {
    return (
      <div
        className={cn(
          "overflow-hidden rounded-3xl border border-[#D4AF37]/40 bg-white shadow-[0_24px_60px_rgba(7,7,9,0.08)]",
          className
        )}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 bg-[#070709] px-6 py-3.5 text-white">
          <span className="inline-flex items-center gap-2 font-mono text-[0.7rem] font-bold uppercase tracking-[0.14em] text-[#E5C45E]">
            <span className="size-2 rounded-full bg-[#D4AF37]" aria-hidden="true" />
            Postulación lista · 100 Mujeres Cambiando el Mundo
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3 py-1 text-xs font-bold text-white transition-colors hover:border-[#D4AF37] hover:text-[#E5C45E]"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              Editar datos
            </button>
            {onClose && (
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar postulación"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#070709]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        <div className="p-6 sm:p-8">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/45 bg-[#D4AF37]/15 px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-[#8F6510]">
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
            Pre-registro completado
          </span>

          <h3
            id={inModal ? "cien-mujeres-modal-title" : undefined}
            className="mt-4 font-display text-2xl font-extrabold text-[#0A0A0E]"
          >
            ¡Bienvenida, {fullName.trim()}! Tu lugar está a un clic de confirmarse.
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#43434D]">
            Envía tu postulación por WhatsApp al equipo de Mentes Maestras Editorial para recibir la
            ficha oficial, fechas de cierre de edición y apartar tu capítulo en la obra.
          </p>

          <dl className="mt-5 grid gap-3 rounded-2xl border border-black/10 bg-[#F7F7F9] p-4 text-xs sm:grid-cols-2 sm:text-sm">
            <div>
              <dt className="font-mono text-[0.65rem] uppercase tracking-wider text-[#6C6C78]">
                Perfil
              </dt>
              <dd className="mt-0.5 font-bold text-[#0A0A0E]">{leadershipRole.trim()}</dd>
            </div>
            <div>
              <dt className="font-mono text-[0.65rem] uppercase tracking-wider text-[#6C6C78]">
                Etapa del capítulo
              </dt>
              <dd className="mt-0.5 font-bold text-[#0A0A0E]">{chapterStage}</dd>
            </div>
            <div>
              <dt className="font-mono text-[0.65rem] uppercase tracking-wider text-[#6C6C78]">
                Experiencia
              </dt>
              <dd className="mt-0.5 font-bold text-[#0A0A0E]">{writingExperience}</dd>
            </div>
            <div>
              <dt className="font-mono text-[0.65rem] uppercase tracking-wider text-[#6C6C78]">
                Disponibilidad
              </dt>
              <dd className="mt-0.5 font-bold text-[#0A0A0E]">{availability}</dd>
            </div>
          </dl>

          <div className="mt-6 flex flex-wrap gap-3">
            <MagneticButton
              href={waLink(summaryMessage)}
              target="_blank"
              rel="noopener noreferrer"
              variant="luxury-gold"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Enviar mi postulación por WhatsApp →
            </MagneticButton>
            <MagneticButton href={mailtoHref} variant="outline">
              <Mail className="h-4 w-4" aria-hidden="true" />
              Enviar respaldo por correo
            </MagneticButton>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={cn(
        "overflow-hidden rounded-3xl border border-black/10 bg-white shadow-[0_24px_60px_rgba(7,7,9,0.06)] transition-shadow duration-300 hover:shadow-[0_24px_60px_rgba(7,7,9,0.1)]",
        className
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 bg-[#070709] px-6 py-3.5 text-white">
        <span className="inline-flex items-center gap-2 font-mono text-[0.7rem] font-bold uppercase tracking-[0.14em] text-[#E5C45E]">
          <span className="size-2 rounded-full bg-[#D4AF37]" aria-hidden="true" />
          Convocatoria oficial · 100 Mujeres Cambiando el Mundo
        </span>
        <div className="flex items-center gap-3">
          <span className="hidden font-mono text-[0.68rem] uppercase tracking-wider text-white/75 sm:inline">
            Chingonas y Poderosas × Mentes Maestras
          </span>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar postulación"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#070709]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      <div className="p-6 sm:p-8">
        <div className="mb-6 border-b border-black/10 pb-4">
          <h3
            id={inModal ? "cien-mujeres-modal-title" : undefined}
            className="font-display text-2xl font-extrabold text-[#0A0A0E]"
          >
            Postulación para coautoras de 100 Mujeres Cambiando el Mundo
          </h3>
          <p className="mt-1.5 text-sm text-[#43434D]">
            Comparte tu trayectoria, el mensaje de transformación de tu capítulo y tu disponibilidad
            para formar parte de la edición.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="cm-name" className="mb-1.5 block text-xs font-bold text-[#0A0A0E]">
              Nombre completo *
            </label>
            <input
              id="cm-name"
              type="text"
              required
              placeholder="Ej. Valeria Navarro"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full rounded-xl border border-black/15 bg-[#F7F7F9] px-3.5 py-2.5 text-sm text-[#0A0A0E] placeholder:text-[#6C6C78] transition-colors focus:border-[#0A0A0E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/45"
            />
          </div>

          <div>
            <label htmlFor="cm-email" className="mb-1.5 block text-xs font-bold text-[#0A0A0E]">
              Correo electrónico *
            </label>
            <input
              id="cm-email"
              type="email"
              required
              placeholder="tu@correo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-black/15 bg-[#F7F7F9] px-3.5 py-2.5 text-sm text-[#0A0A0E] placeholder:text-[#6C6C78] transition-colors focus:border-[#0A0A0E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/45"
            />
          </div>

          <div>
            <label htmlFor="cm-wa" className="mb-1.5 block text-xs font-bold text-[#0A0A0E]">
              WhatsApp *
            </label>
            <input
              id="cm-wa"
              type="tel"
              required
              placeholder="+52 55 0000 0000"
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              className="w-full rounded-xl border border-black/15 bg-[#F7F7F9] px-3.5 py-2.5 text-sm text-[#0A0A0E] placeholder:text-[#6C6C78] transition-colors focus:border-[#0A0A0E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/45"
            />
          </div>

          <div>
            <label htmlFor="cm-city" className="mb-1.5 block text-xs font-bold text-[#0A0A0E]">
              Ciudad y país *
            </label>
            <input
              id="cm-city"
              type="text"
              required
              placeholder="Ej. Monterrey, México"
              value={cityCountry}
              onChange={(e) => setCityCountry(e.target.value)}
              className="w-full rounded-xl border border-black/15 bg-[#F7F7F9] px-3.5 py-2.5 text-sm text-[#0A0A0E] placeholder:text-[#6C6C78] transition-colors focus:border-[#0A0A0E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/45"
            />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="cm-role" className="mb-1.5 block text-xs font-bold text-[#0A0A0E]">
              Rol de liderazgo, emprendimiento o especialidad *
            </label>
            <input
              id="cm-role"
              type="text"
              required
              placeholder="Ej. Fundadora, Directora de Capital Humano, Mentora, Doctora, Consultora..."
              value={leadershipRole}
              onChange={(e) => setLeadershipRole(e.target.value)}
              className="w-full rounded-xl border border-black/15 bg-[#F7F7F9] px-3.5 py-2.5 text-sm text-[#0A0A0E] placeholder:text-[#6C6C78] transition-colors focus:border-[#0A0A0E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/45"
            />
          </div>

          {/* Experiencia previa */}
          <div className="sm:col-span-2">
            <span className="mb-2 block text-xs font-bold text-[#0A0A0E]">
              1. Tu experiencia escribiendo *
            </span>
            <div className="grid gap-2.5 sm:grid-cols-3">
              {WRITING_EXPERIENCE.map((opt) => {
                const active = writingExperience === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setWritingExperience(opt.value)}
                    className={cn(
                      "rounded-2xl border p-3.5 text-left transition-all",
                      active
                        ? "border-[#D4AF37] bg-[#D4AF37]/10 ring-1 ring-[#D4AF37]"
                        : "border-black/15 bg-[#F7F7F9] hover:border-black/35 hover:bg-white"
                    )}
                  >
                    <strong className="block font-display text-sm font-bold text-[#0A0A0E]">
                      {opt.value}
                    </strong>
                    <span className="mt-0.5 block text-xs text-[#43434D]">{opt.desc}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Etapa del capítulo */}
          <div className="sm:col-span-2">
            <span className="mb-2 block text-xs font-bold text-[#0A0A0E]">
              2. ¿En qué etapa está tu capítulo? *
            </span>
            <div className="grid gap-2.5 sm:grid-cols-3">
              {CHAPTER_STAGES.map((opt) => {
                const active = chapterStage === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setChapterStage(opt.value)}
                    className={cn(
                      "rounded-2xl border p-3.5 text-left transition-all",
                      active
                        ? "border-[#D4AF37] bg-[#D4AF37]/10 ring-1 ring-[#D4AF37]"
                        : "border-black/15 bg-[#F7F7F9] hover:border-black/35 hover:bg-white"
                    )}
                  >
                    <strong className="block font-display text-sm font-bold text-[#0A0A0E]">
                      {opt.value}
                    </strong>
                    <span className="mt-0.5 block text-xs text-[#43434D]">{opt.desc}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Disponibilidad */}
          <div className="sm:col-span-2">
            <span className="mb-2 block text-xs font-bold text-[#0A0A0E]">
              3. Disponibilidad para arrancar *
            </span>
            <div className="flex flex-wrap gap-2">
              {AVAILABILITY_OPTIONS.map((opt) => {
                const active = availability === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setAvailability(opt)}
                    className={cn(
                      "rounded-full border px-4 py-2 text-xs font-bold transition-colors",
                      active
                        ? "border-[#0A0A0E] bg-[#0A0A0E] text-[#E5C45E]"
                        : "border-black/15 bg-[#F7F7F9] text-[#0A0A0E] hover:border-black/35 hover:bg-white"
                    )}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Ángulo de historia */}
          <div className="sm:col-span-2">
            <label htmlFor="cm-story" className="mb-1.5 block text-xs font-bold text-[#0A0A0E]">
              ¿Qué miedo superaste o qué mensaje transformador compartirás en tu capítulo? *
            </label>
            <textarea
              id="cm-story"
              rows={3}
              required
              placeholder="Resume el punto de quiebre, aprendizaje o método que quieres legar a otras mujeres..."
              value={storyAngle}
              onChange={(e) => setStoryAngle(e.target.value)}
              className="w-full rounded-xl border border-black/15 bg-[#F7F7F9] px-3.5 py-2.5 text-sm text-[#0A0A0E] placeholder:text-[#6C6C78] transition-colors focus:border-[#0A0A0E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/45"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="flex cursor-pointer items-start gap-2.5 text-xs text-[#43434D]">
              <input
                type="checkbox"
                checked={privacy}
                onChange={(e) => setPrivacy(e.target.checked)}
                required
                className="mt-0.5 h-4 w-4 accent-[#0A0A0E]"
              />
              <span>
                Acepto los{" "}
                <Link to="/terminos" className="font-semibold text-[#0A0A0E] underline">
                  Términos y Condiciones
                </Link>
                , la{" "}
                <Link to="/reembolsos" className="font-semibold text-[#0A0A0E] underline">
                  Política de Reembolso
                </Link>{" "}
                y la{" "}
                <Link to="/privacidad" className="font-semibold text-[#0A0A0E] underline">
                  Política de Privacidad
                </Link>{" "}
                de Mentes Maestras Editorial para mi postulación a 100 Mujeres Cambiando el Mundo.
              </span>
            </label>
          </div>
        </div>

        {error && (
          <p
            role="status"
            aria-live="polite"
            className="mt-4 rounded-xl border border-[#D4AF37]/50 bg-[#D4AF37]/15 px-3.5 py-2.5 text-xs font-bold text-[#0A0A0E]"
          >
            {error}
          </p>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-black/10 pt-5">
          <a
            href={MM_DATA.collaborativeBooks[0].pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-bold text-[#0A0A0E] underline underline-offset-4 hover:text-[#43434D]"
          >
            Ver ficha técnica PDF de 100 Mujeres ↗
          </a>
          <MagneticButton type="submit" variant="luxury-gold">
            Postularme a 100 Mujeres →
          </MagneticButton>
        </div>
      </div>
    </form>
  );
}
