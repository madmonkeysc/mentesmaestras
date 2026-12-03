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
          "overflow-hidden rounded-2xl border border-[#D4AF37]/40 bg-white shadow-[0_8px_24px_rgba(0,0,0,0.06)]",
          className
        )}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 bg-[#0C0B0A] px-6 py-3.5 text-[#F3F1EC]">
          <span className="inline-flex items-center gap-2 font-mono text-xs text-[#E5C45E]">
            <span className="size-2 rounded-full bg-[#D4AF37]" aria-hidden="true" />
            Postulación lista · 100 Mujeres Cambiando el Mundo
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-white/[0.14] px-3 text-xs font-medium text-[#F3F1EC] transition-colors duration-150 hover:border-[#D4AF37] hover:text-[#E5C45E]"
            >
              <RotateCcw className="h-3.5 w-3.5 stroke-[1.5]" aria-hidden="true" />
              Editar datos
            </button>
            {onClose && (
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar postulación"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.14] text-[#F3F1EC] transition-colors duration-150 hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0C0B0A]"
              >
                <X className="h-4 w-4 stroke-[1.5]" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        <div className="p-6 sm:p-8">
          <span className="inline-flex items-center gap-1.5 rounded-md border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-2.5 py-1 font-mono text-xs font-medium text-[#8A6212]">
            <Check className="h-3.5 w-3.5 stroke-[1.5]" aria-hidden="true" />
            Pre-registro completado
          </span>

          <h3
            id={inModal ? "cien-mujeres-modal-title" : undefined}
            className="mt-4 font-display text-2xl font-medium text-[#161513]"
          >
            Bienvenida, {fullName.trim()}: tu lugar está a un paso de confirmarse
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#55514B]">
            Envía tu postulación por WhatsApp al equipo de Mentes Maestras Editorial para recibir la
            ficha oficial, fechas de cierre de edición y apartar tu capítulo en la obra.
          </p>

          <dl className="mt-5 grid gap-3 rounded-xl border border-black/[0.08] bg-[#F7F5F0] p-4 text-xs sm:grid-cols-2 sm:text-sm">
            <div>
              <dt className="font-mono text-xs text-[#736E66]">
                Perfil
              </dt>
              <dd className="mt-0.5 font-medium text-[#161513]">{leadershipRole.trim()}</dd>
            </div>
            <div>
              <dt className="font-mono text-xs text-[#736E66]">
                Etapa del capítulo
              </dt>
              <dd className="mt-0.5 font-medium text-[#161513]">{chapterStage}</dd>
            </div>
            <div>
              <dt className="font-mono text-xs text-[#736E66]">
                Experiencia
              </dt>
              <dd className="mt-0.5 font-medium text-[#161513]">{writingExperience}</dd>
            </div>
            <div>
              <dt className="font-mono text-xs text-[#736E66]">
                Disponibilidad
              </dt>
              <dd className="mt-0.5 font-medium text-[#161513]">{availability}</dd>
            </div>
          </dl>

          <div className="mt-6 flex flex-wrap gap-3">
            <MagneticButton
              href={waLink(summaryMessage)}
              target="_blank"
              rel="noopener noreferrer"
              variant="luxury-gold"
            >
              <MessageCircle className="h-4 w-4 stroke-[1.5]" aria-hidden="true" />
              Enviar mi postulación por WhatsApp →
            </MagneticButton>
            <MagneticButton href={mailtoHref} variant="outline">
              <Mail className="h-4 w-4 stroke-[1.5]" aria-hidden="true" />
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
        "overflow-hidden rounded-2xl border border-black/[0.08] bg-white shadow-[0_8px_24px_rgba(0,0,0,0.06)]",
        className
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 bg-[#0C0B0A] px-6 py-3.5 text-[#F3F1EC]">
        <span className="inline-flex items-center gap-2 font-mono text-xs text-[#E5C45E]">
          <span className="size-2 rounded-full bg-[#D4AF37]" aria-hidden="true" />
          Convocatoria oficial · 100 Mujeres Cambiando el Mundo
        </span>
        <div className="flex items-center gap-3">
          <span className="hidden font-mono text-xs text-[#ABA69D] sm:inline">
            Chingonas y Poderosas × Mentes Maestras
          </span>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar postulación"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.14] text-[#F3F1EC] transition-colors duration-150 hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0C0B0A]"
            >
              <X className="h-4 w-4 stroke-[1.5]" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      <div className="p-6 sm:p-8">
        <div className="mb-6 border-b border-black/[0.08] pb-4">
          <h3
            id={inModal ? "cien-mujeres-modal-title" : undefined}
            className="font-display text-2xl font-medium text-[#161513]"
          >
            Postulación para coautoras de 100 Mujeres Cambiando el Mundo
          </h3>
          <p className="mt-1.5 text-sm text-[#55514B]">
            Comparte tu trayectoria, el mensaje de transformación de tu capítulo y tu disponibilidad
            para formar parte de la edición.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="cm-name" className="mb-1.5 block text-xs font-medium text-[#161513]">
              Nombre completo *
            </label>
            <input
              id="cm-name"
              type="text"
              required
              placeholder="Ej. Valeria Navarro"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="h-11 w-full rounded-lg border border-black/[0.12] bg-[#F7F5F0] px-3.5 text-sm text-[#161513] placeholder:text-[#736E66] transition-colors duration-150 focus:border-[#161513] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="cm-email" className="mb-1.5 block text-xs font-medium text-[#161513]">
              Correo electrónico *
            </label>
            <input
              id="cm-email"
              type="email"
              required
              placeholder="tu@correo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-11 w-full rounded-lg border border-black/[0.12] bg-[#F7F5F0] px-3.5 text-sm text-[#161513] placeholder:text-[#736E66] transition-colors duration-150 focus:border-[#161513] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="cm-wa" className="mb-1.5 block text-xs font-medium text-[#161513]">
              WhatsApp *
            </label>
            <input
              id="cm-wa"
              type="tel"
              required
              placeholder="+52 55 0000 0000"
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              className="h-11 w-full rounded-lg border border-black/[0.12] bg-[#F7F5F0] px-3.5 text-sm text-[#161513] placeholder:text-[#736E66] transition-colors duration-150 focus:border-[#161513] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="cm-city" className="mb-1.5 block text-xs font-medium text-[#161513]">
              Ciudad y país *
            </label>
            <input
              id="cm-city"
              type="text"
              required
              placeholder="Ej. Monterrey, México"
              value={cityCountry}
              onChange={(e) => setCityCountry(e.target.value)}
              className="h-11 w-full rounded-lg border border-black/[0.12] bg-[#F7F5F0] px-3.5 text-sm text-[#161513] placeholder:text-[#736E66] transition-colors duration-150 focus:border-[#161513] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="cm-role" className="mb-1.5 block text-xs font-medium text-[#161513]">
              Rol de liderazgo, emprendimiento o especialidad *
            </label>
            <input
              id="cm-role"
              type="text"
              required
              placeholder="Ej. Fundadora, Directora de Capital Humano, Mentora, Doctora"
              value={leadershipRole}
              onChange={(e) => setLeadershipRole(e.target.value)}
              className="h-11 w-full rounded-lg border border-black/[0.12] bg-[#F7F5F0] px-3.5 text-sm text-[#161513] placeholder:text-[#736E66] transition-colors duration-150 focus:border-[#161513] focus:bg-white focus:outline-none"
            />
          </div>

          {/* Experiencia previa */}
          <div className="sm:col-span-2">
            <span className="mb-2 block text-xs font-medium text-[#161513]">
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
                      "rounded-xl border p-3.5 text-left transition-colors duration-150",
                      active
                        ? "border-[#D4AF37] bg-[#D4AF37]/10"
                        : "border-black/[0.1] bg-[#F7F5F0] hover:border-black/[0.24] hover:bg-white"
                    )}
                  >
                    <strong className="block font-sans text-sm font-medium text-[#161513]">
                      {opt.value}
                    </strong>
                    <span className="mt-0.5 block text-xs text-[#55514B]">{opt.desc}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Etapa del capítulo */}
          <div className="sm:col-span-2">
            <span className="mb-2 block text-xs font-medium text-[#161513]">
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
                      "rounded-xl border p-3.5 text-left transition-colors duration-150",
                      active
                        ? "border-[#D4AF37] bg-[#D4AF37]/10"
                        : "border-black/[0.1] bg-[#F7F5F0] hover:border-black/[0.24] hover:bg-white"
                    )}
                  >
                    <strong className="block font-sans text-sm font-medium text-[#161513]">
                      {opt.value}
                    </strong>
                    <span className="mt-0.5 block text-xs text-[#55514B]">{opt.desc}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Disponibilidad */}
          <div className="sm:col-span-2">
            <span className="mb-2 block text-xs font-medium text-[#161513]">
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
                      "h-9 rounded-lg border px-4 text-xs font-medium transition-colors duration-150",
                      active
                        ? "border-[#161513] bg-[#161513] text-[#E5C45E]"
                        : "border-black/[0.1] bg-[#F7F5F0] text-[#161513] hover:border-black/[0.24] hover:bg-white"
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
            <label htmlFor="cm-story" className="mb-1.5 block text-xs font-medium text-[#161513]">
              ¿Qué miedo superaste o qué mensaje transformador compartirás en tu capítulo? *
            </label>
            <textarea
              id="cm-story"
              rows={3}
              required
              placeholder="Resume el punto de quiebre, aprendizaje o método que quieres legar a otras mujeres"
              value={storyAngle}
              onChange={(e) => setStoryAngle(e.target.value)}
              className="w-full rounded-lg border border-black/[0.12] bg-[#F7F5F0] px-3.5 py-2.5 text-sm text-[#161513] placeholder:text-[#736E66] transition-colors duration-150 focus:border-[#161513] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="flex cursor-pointer items-start gap-2.5 text-xs text-[#55514B]">
              <input
                type="checkbox"
                checked={privacy}
                onChange={(e) => setPrivacy(e.target.checked)}
                required
                className="mt-0.5 h-4 w-4 accent-[#161513]"
              />
              <span>
                Acepto los{" "}
                <Link to="/terminos" className="font-medium text-[#161513] underline">
                  Términos y Condiciones
                </Link>
                , la{" "}
                <Link to="/reembolsos" className="font-medium text-[#161513] underline">
                  Política de Reembolso
                </Link>{" "}
                y la{" "}
                <Link to="/privacidad" className="font-medium text-[#161513] underline">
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
            className="mt-4 rounded-lg border border-[#DC2626]/30 bg-[#DC2626]/5 px-3.5 py-2.5 text-xs font-medium text-[#DC2626]"
          >
            {error}
          </p>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-black/[0.08] pt-5">
          <a
            href={MM_DATA.collaborativeBooks[0].pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-medium text-[#161513] underline underline-offset-4 hover:text-[#55514B]"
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
