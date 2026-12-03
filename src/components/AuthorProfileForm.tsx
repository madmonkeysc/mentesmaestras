import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Check, Copy, Mail, MessageCircle, RotateCcw } from "lucide-react";
import { MM_DATA } from "@/data/editorialData";
import { submitEditorialLead } from "@/lib/leadCapture";
import { cn, validEmail, waLink } from "@/lib/utils";
import { MagneticButton } from "@/components/ui/MagneticButton";

const WRITING_STAGES = [
  { value: "Solo tengo la idea", desc: "Busco ordenar el concepto y el índice." },
  { value: "Tengo notas o índice", desc: "Ya tengo pilares y apuntes clave." },
  { value: "Manuscrito en proceso (30–70%)", desc: "Avancé capítulos y necesito estructura y cierre." },
  { value: "Manuscrito terminado", desc: "Listo para informe de lectura, corrección y edición." },
] as const;

const ROUTE_OPTIONS = [
  "Libro individual (Sello Editorial)",
  "Coautoría colaborativa",
  "Quiero recomendación",
] as const;

const GOAL_OPTIONS = [
  "Autoridad y marca personal",
  "Atraer clientes / B2B",
  "Conferencias y medios",
  "Legado personal",
] as const;

interface AuthorProfileFormProps {
  defaultRoute?: string;
  className?: string;
}

function detectEditorialProfile(stage: string, route: string): {
  title: string;
  note: string;
} {
  if (route.includes("Coautoría")) {
    return {
      title: "Perfil Coautor Estratégico",
      note: "Ideal para validar tu posicionamiento con un capítulo de alto impacto acompañado por otros líderes.",
    };
  }
  if (stage.includes("terminado") || stage.includes("30–70%")) {
    return {
      title: "Perfil Autor Sello Integral",
      note: "Tu avance permite pasar directamente a valoración de lectura, pulido editorial y diseño de edición propia.",
    };
  }
  return {
    title: "Perfil Autor en Incubación Guiada",
    note: "Te conviene definir primero tu ángulo comercial, mapa de capítulos y elegir si arrancas con libro propio o coautoría.",
  };
}

export function AuthorProfileForm({
  defaultRoute = "Quiero recomendación",
  className,
}: AuthorProfileFormProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [cityCountry, setCityCountry] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [bookIdea, setBookIdea] = useState("");
  const [stage, setStage] = useState<string>("");
  const [routePreference, setRoutePreference] = useState<string>(defaultRoute);
  const [goal, setGoal] = useState<string>("");
  const [privacy, setPrivacy] = useState(false);

  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (fullName.trim().length < 2) {
      setError("Escribe tu nombre completo para generar tu perfil.");
      return;
    }
    if (!validEmail(email.trim())) {
      setError("Ingresa un correo electrónico válido.");
      return;
    }
    if (whatsapp.trim().length < 7) {
      setError("Ingresa tu número de WhatsApp con lada o código de país.");
      return;
    }
    if (specialty.trim().length < 2) {
      setError("Cuéntanos tu especialidad, profesión o industria.");
      return;
    }
    if (!stage) {
      setError("Selecciona en qué etapa de escritura te encuentras hoy.");
      return;
    }
    if (!routePreference) {
      setError("Selecciona el formato editorial que más te interesa.");
      return;
    }
    if (!goal) {
      setError("Selecciona tu objetivo principal al publicar.");
      return;
    }
    if (bookIdea.trim().length < 8) {
      setError("Describe brevemente el tema o historia que quieres escribir.");
      return;
    }
    if (!privacy) {
      setError("Acepta los Términos y Condiciones, Política de Reembolso y Privacidad antes de enviar tu perfil.");
      return;
    }

    setError("");
    setSubmitted(true);
    const detectedInfo = detectEditorialProfile(stage, routePreference);
    submitEditorialLead({
      source: "perfilamiento-autor",
      fullName: fullName.trim(),
      email: email.trim(),
      whatsapp: whatsapp.trim(),
      cityCountry: cityCountry.trim(),
      meta: {
        detectedProfile: detectedInfo.title,
        specialty: specialty.trim(),
        stage,
        routePreference,
        goal,
        bookIdea: bookIdea.trim(),
      },
    });
  };

  const detected = detectEditorialProfile(stage, routePreference);
  const summaryMessage = [
    "Hola Mentes Maestras Editorial, completé mi Perfilamiento de Autor Nuevo:",
    `• Perfil detectado: ${detected.title}`,
    `• Nombre: ${fullName.trim()}`,
    `• Correo: ${email.trim()}`,
    `• WhatsApp: ${whatsapp.trim()}`,
    cityCountry.trim() ? `• Ciudad / País: ${cityCountry.trim()}` : null,
    `• Especialidad / Industria: ${specialty.trim()}`,
    `• Etapa de escritura: ${stage}`,
    `• Ruta de interés: ${routePreference}`,
    `• Objetivo principal: ${goal}`,
    `• Tema o metodología: ${bookIdea.trim()}`,
  ]
    .filter(Boolean)
    .join("\n");

  const mailtoHref = `mailto:${MM_DATA.contact.email}?subject=${encodeURIComponent(
    `Perfil de Nuevo Autor: ${fullName.trim()}`
  )}&body=${encodeURIComponent(summaryMessage)}`;

  const handleCopy = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(summaryMessage).then(() => {
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2200);
      });
    }
  };

  if (submitted) {
    return (
      <div
        className={cn(
          "rounded-3xl border border-black/10 bg-white p-6 shadow-sm sm:p-8",
          className
        )}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/10 pb-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#0A0A0E] bg-[#FCF200] px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-wider text-[#0A0A0E]">
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
            {detected.title}
          </span>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#0A0A0E]/25 px-3 py-1.5 text-xs font-bold text-[#0A0A0E] transition-colors hover:border-[#0A0A0E]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Editar respuestas
          </button>
        </div>

        <h3 className="mt-5 font-display text-2xl font-extrabold text-[#0A0A0E]">
          ¡Perfil listo, {fullName.trim()}!
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#43434D]">{detected.note}</p>

        <dl className="mt-5 grid gap-3 rounded-2xl border border-[#0A0A0E]/15 bg-white p-4 text-xs sm:grid-cols-2 sm:text-sm">
          <div>
            <dt className="font-mono text-[0.65rem] uppercase tracking-wider text-[#6C6C78]">
              Etapa actual
            </dt>
            <dd className="mt-0.5 font-bold text-[#0A0A0E]">{stage}</dd>
          </div>
          <div>
            <dt className="font-mono text-[0.65rem] uppercase tracking-wider text-[#6C6C78]">
              Ruta sugerida
            </dt>
            <dd className="mt-0.5 font-bold text-[#0A0A0E]">{routePreference}</dd>
          </div>
          <div>
            <dt className="font-mono text-[0.65rem] uppercase tracking-wider text-[#6C6C78]">
              Especialidad
            </dt>
            <dd className="mt-0.5 font-bold text-[#0A0A0E]">{specialty.trim()}</dd>
          </div>
          <div>
            <dt className="font-mono text-[0.65rem] uppercase tracking-wider text-[#6C6C78]">
              Objetivo clave
            </dt>
            <dd className="mt-0.5 font-bold text-[#0A0A0E]">{goal}</dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-wrap gap-3">
          <MagneticButton
            href={waLink(summaryMessage)}
            target="_blank"
            rel="noopener noreferrer"
            variant="sheen"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Enviar mi perfil por WhatsApp editorial →
          </MagneticButton>
          <MagneticButton href={mailtoHref} variant="primary">
            <Mail className="h-4 w-4" aria-hidden="true" />
            Enviar por correo
          </MagneticButton>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 rounded-full border border-[#0A0A0E] bg-white px-4 py-2.5 text-xs font-bold text-[#0A0A0E] transition-colors hover:bg-[#FCF200]"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? "¡Perfil copiado!" : "Copiar perfil"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={cn(
        "rounded-3xl border border-black/10 bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-[0_20px_50px_rgba(7,7,9,0.07)] sm:p-8",
        className
      )}
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-black/10 pb-4">
        <div>
          <span className="font-condensed text-xs font-semibold uppercase tracking-[0.2em] text-[#0A0A0E]">
            Perfilamiento editorial · Autores nuevos
          </span>
          <h3 className="mt-1 font-display text-2xl font-extrabold text-[#0A0A0E]">
            Cuéntanos qué quieres escribir y en qué etapa estás
          </h3>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-[#F7F7F9] px-3 py-1 font-mono text-[0.68rem] font-bold uppercase tracking-wider text-[#0A0A0E]">
          <span
            className="h-1.5 w-1.5 rounded-full bg-[#FCF200] ring-1 ring-[#0A0A0E]/20"
            aria-hidden="true"
          />
          Evaluación directa
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="ap-name" className="mb-1.5 block text-xs font-bold text-[#0A0A0E]">
            Nombre completo *
          </label>
          <input
            id="ap-name"
            type="text"
            required
            placeholder="Ej. Roberto Méndez"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full rounded-xl border border-black/15 bg-[#F7F7F9] px-3.5 py-2.5 text-sm text-[#0A0A0E] placeholder:text-[#6C6C78] transition-colors focus:border-[#0A0A0E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FCF200]/60"
          />
        </div>

        <div>
          <label htmlFor="ap-email" className="mb-1.5 block text-xs font-bold text-[#0A0A0E]">
            Correo electrónico *
          </label>
          <input
            id="ap-email"
            type="email"
            required
            placeholder="tu@correo.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-xl border border-black/15 bg-[#F7F7F9] px-3.5 py-2.5 text-sm text-[#0A0A0E] placeholder:text-[#6C6C78] transition-colors focus:border-[#0A0A0E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FCF200]/60"
          />
        </div>

        <div>
          <label htmlFor="ap-wa" className="mb-1.5 block text-xs font-bold text-[#0A0A0E]">
            WhatsApp *
          </label>
          <input
            id="ap-wa"
            type="tel"
            required
            placeholder="+52 55 0000 0000"
            value={whatsapp}
            onChange={(e) => setWhatsapp(e.target.value)}
            className="w-full rounded-xl border border-black/15 bg-[#F7F7F9] px-3.5 py-2.5 text-sm text-[#0A0A0E] placeholder:text-[#6C6C78] transition-colors focus:border-[#0A0A0E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FCF200]/60"
          />
        </div>

        <div>
          <label htmlFor="ap-city" className="mb-1.5 block text-xs font-bold text-[#0A0A0E]">
            Ciudad y país
          </label>
          <input
            id="ap-city"
            type="text"
            placeholder="Ej. Ciudad de México, México"
            value={cityCountry}
            onChange={(e) => setCityCountry(e.target.value)}
            className="w-full rounded-xl border border-black/15 bg-[#F7F7F9] px-3.5 py-2.5 text-sm text-[#0A0A0E] placeholder:text-[#6C6C78] transition-colors focus:border-[#0A0A0E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FCF200]/60"
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="ap-specialty" className="mb-1.5 block text-xs font-bold text-[#0A0A0E]">
            Especialidad, profesión o industria *
          </label>
          <input
            id="ap-specialty"
            type="text"
            required
            placeholder="Ej. Consultoría B2B, Recursos Humanos, Finanzas, Bienestar..."
            value={specialty}
            onChange={(e) => setSpecialty(e.target.value)}
            className="w-full rounded-xl border border-black/15 bg-[#F7F7F9] px-3.5 py-2.5 text-sm text-[#0A0A0E] placeholder:text-[#6C6C78] transition-colors focus:border-[#0A0A0E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FCF200]/60"
          />
        </div>

        {/* Etapa actual */}
        <div className="sm:col-span-2">
          <span className="mb-2 block text-xs font-bold text-[#0A0A0E]">
            1. ¿En qué etapa está tu manuscrito o proyecto? *
          </span>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {WRITING_STAGES.map((opt) => {
              const active = stage === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setStage(opt.value)}
                  className={cn(
                    "rounded-2xl border p-3.5 text-left transition-all",
                    active
                      ? "border-[#0A0A0E] bg-[#FCF200]/25 ring-2 ring-[#FCF200]"
                      : "border-black/15 bg-[#F7F7F9] hover:border-[#0A0A0E] hover:bg-white"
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

        {/* Ruta preferida */}
        <div className="sm:col-span-2">
          <span className="mb-2 block text-xs font-bold text-[#0A0A0E]">
            2. ¿Cómo te imaginas publicando? *
          </span>
          <div className="flex flex-wrap gap-2">
            {ROUTE_OPTIONS.map((opt) => {
              const active = routePreference === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setRoutePreference(opt)}
                  className={cn(
                    "rounded-full border px-4 py-2 text-xs font-bold transition-colors",
                    active
                      ? "border-[#0A0A0E] bg-[#0A0A0E] text-[#FCF200]"
                      : "border-black/15 bg-[#F7F7F9] text-[#0A0A0E] hover:border-[#0A0A0E] hover:bg-white"
                  )}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>

        {/* Objetivo principal */}
        <div className="sm:col-span-2">
          <span className="mb-2 block text-xs font-bold text-[#0A0A0E]">
            3. ¿Qué objetivo quieres impulsar con tu libro? *
          </span>
          <div className="flex flex-wrap gap-2">
            {GOAL_OPTIONS.map((opt) => {
              const active = goal === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setGoal(opt)}
                  className={cn(
                    "rounded-full border px-4 py-2 text-xs font-bold transition-colors",
                    active
                      ? "border-[#0A0A0E] bg-[#FCF200] text-[#0A0A0E]"
                      : "border-black/15 bg-[#F7F7F9] text-[#0A0A0E] hover:border-[#0A0A0E] hover:bg-white"
                  )}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tema / Idea */}
        <div className="sm:col-span-2">
          <label htmlFor="ap-idea" className="mb-1.5 block text-xs font-bold text-[#0A0A0E]">
            ¿Qué tema, metodología o historia quieres escribir? *
          </label>
          <textarea
            id="ap-idea"
            rows={3}
            required
            placeholder="Cuéntanos en pocas líneas la idea central de tu libro y a qué lector quieres llegar..."
            value={bookIdea}
            onChange={(e) => setBookIdea(e.target.value)}
            className="w-full rounded-xl border border-black/15 bg-[#F7F7F9] px-3.5 py-2.5 text-sm text-[#0A0A0E] placeholder:text-[#6C6C78] transition-colors focus:border-[#0A0A0E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FCF200]/60"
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
              de Mentes Maestras Editorial.
            </span>
          </label>
        </div>
      </div>

      {error && (
        <p
          role="status"
          aria-live="polite"
          className="mt-4 rounded-xl border border-[#0A0A0E] bg-[#FCF200]/25 px-3.5 py-2.5 text-xs font-bold text-[#0A0A0E]"
        >
          {error}
        </p>
      )}

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-black/10 pt-5">
        <span className="text-xs text-[#6C6C78]">
          Al enviar generamos tu ficha de autor para WhatsApp o correo.
        </span>
        <MagneticButton type="submit" variant="gold">
          Perfilar mi proyecto editorial →
        </MagneticButton>
      </div>
    </form>
  );
}
