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
          "rounded-2xl border border-black/[0.08] bg-white p-6 sm:p-8",
          className
        )}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/[0.08] pb-4">
          <span className="inline-flex items-center gap-2 rounded-md border border-black/[0.1] bg-[#FCF200] px-3 py-1 font-mono text-xs font-medium text-[#0C0B0A]">
            <Check className="h-3.5 w-3.5 stroke-[1.5]" aria-hidden="true" />
            {detected.title}
          </span>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-black/[0.14] px-3 text-xs font-medium text-[#161513] transition-colors duration-150 hover:border-black/[0.28]"
          >
            <RotateCcw className="h-3.5 w-3.5 stroke-[1.5]" aria-hidden="true" />
            Editar respuestas
          </button>
        </div>

        <h3 className="mt-5 font-display text-2xl font-medium text-[#161513]">
          Perfil listo, {fullName.trim()}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#55514B]">{detected.note}</p>

        <dl className="mt-5 grid gap-3 rounded-xl border border-black/[0.08] bg-[#F7F5F0] p-4 text-xs sm:grid-cols-2 sm:text-sm">
          <div>
            <dt className="font-mono text-xs text-[#736E66]">
              Etapa actual
            </dt>
            <dd className="mt-0.5 font-medium text-[#161513]">{stage}</dd>
          </div>
          <div>
            <dt className="font-mono text-xs text-[#736E66]">
              Ruta sugerida
            </dt>
            <dd className="mt-0.5 font-medium text-[#161513]">{routePreference}</dd>
          </div>
          <div>
            <dt className="font-mono text-xs text-[#736E66]">
              Especialidad
            </dt>
            <dd className="mt-0.5 font-medium text-[#161513]">{specialty.trim()}</dd>
          </div>
          <div>
            <dt className="font-mono text-xs text-[#736E66]">
              Objetivo clave
            </dt>
            <dd className="mt-0.5 font-medium text-[#161513]">{goal}</dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-wrap gap-3">
          <MagneticButton
            href={waLink(summaryMessage)}
            target="_blank"
            rel="noopener noreferrer"
            variant="gold"
          >
            <MessageCircle className="h-4 w-4 stroke-[1.5]" aria-hidden="true" />
            Enviar mi perfil por WhatsApp editorial →
          </MagneticButton>
          <MagneticButton href={mailtoHref} variant="primary">
            <Mail className="h-4 w-4 stroke-[1.5]" aria-hidden="true" />
            Enviar por correo
          </MagneticButton>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex h-11 items-center gap-2 rounded-lg border border-black/[0.14] bg-white px-4 text-xs font-medium text-[#161513] transition-colors duration-150 hover:bg-[#FCF200]"
          >
            {copied ? <Check className="h-4 w-4 stroke-[1.5]" /> : <Copy className="h-4 w-4 stroke-[1.5]" />}
            {copied ? "Perfil copiado" : "Copiar perfil"}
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
        "rounded-2xl border border-black/[0.08] bg-white p-6 sm:p-8",
        className
      )}
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-black/[0.08] pb-4">
        <div>
          <span className="font-mono text-xs font-medium text-[#736E66]">
            Perfilamiento editorial · Autores nuevos
          </span>
          <h3 className="mt-1 font-display text-2xl font-medium text-[#161513]">
            Cuéntanos qué quieres escribir y en qué etapa estás
          </h3>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-md border border-black/[0.08] bg-[#F7F5F0] px-2.5 py-1 font-mono text-xs text-[#55514B]">
          <span
            className="h-1.5 w-1.5 rounded-full bg-[#16A34A]"
            aria-hidden="true"
          />
          Evaluación directa
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="ap-name" className="mb-1.5 block text-xs font-medium text-[#161513]">
            Nombre completo *
          </label>
          <input
            id="ap-name"
            type="text"
            required
            placeholder="Ej. Roberto Méndez"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="h-11 w-full rounded-lg border border-black/[0.12] bg-[#F7F5F0] px-3.5 text-sm text-[#161513] placeholder:text-[#736E66] transition-colors duration-150 focus:border-[#161513] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="ap-email" className="mb-1.5 block text-xs font-medium text-[#161513]">
            Correo electrónico *
          </label>
          <input
            id="ap-email"
            type="email"
            required
            placeholder="tu@correo.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="h-11 w-full rounded-lg border border-black/[0.12] bg-[#F7F5F0] px-3.5 text-sm text-[#161513] placeholder:text-[#736E66] transition-colors duration-150 focus:border-[#161513] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="ap-wa" className="mb-1.5 block text-xs font-medium text-[#161513]">
            WhatsApp *
          </label>
          <input
            id="ap-wa"
            type="tel"
            required
            placeholder="+52 55 0000 0000"
            value={whatsapp}
            onChange={(e) => setWhatsapp(e.target.value)}
            className="h-11 w-full rounded-lg border border-black/[0.12] bg-[#F7F5F0] px-3.5 text-sm text-[#161513] placeholder:text-[#736E66] transition-colors duration-150 focus:border-[#161513] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="ap-city" className="mb-1.5 block text-xs font-medium text-[#161513]">
            Ciudad y país
          </label>
          <input
            id="ap-city"
            type="text"
            placeholder="Ej. Ciudad de México, México"
            value={cityCountry}
            onChange={(e) => setCityCountry(e.target.value)}
            className="h-11 w-full rounded-lg border border-black/[0.12] bg-[#F7F5F0] px-3.5 text-sm text-[#161513] placeholder:text-[#736E66] transition-colors duration-150 focus:border-[#161513] focus:bg-white focus:outline-none"
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="ap-specialty" className="mb-1.5 block text-xs font-medium text-[#161513]">
            Especialidad, profesión o industria *
          </label>
          <input
            id="ap-specialty"
            type="text"
            required
            placeholder="Ej. Consultoría B2B, Recursos Humanos, Finanzas, Bienestar"
            value={specialty}
            onChange={(e) => setSpecialty(e.target.value)}
            className="h-11 w-full rounded-lg border border-black/[0.12] bg-[#F7F5F0] px-3.5 text-sm text-[#161513] placeholder:text-[#736E66] transition-colors duration-150 focus:border-[#161513] focus:bg-white focus:outline-none"
          />
        </div>

        {/* Etapa actual */}
        <div className="sm:col-span-2">
          <span className="mb-2 block text-xs font-medium text-[#161513]">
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
                    "rounded-xl border p-3.5 text-left transition-colors duration-150",
                    active
                      ? "border-[#161513] bg-[#FCF200]/20"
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

        {/* Ruta preferida */}
        <div className="sm:col-span-2">
          <span className="mb-2 block text-xs font-medium text-[#161513]">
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
                    "h-9 rounded-lg border px-4 text-xs font-medium transition-colors duration-150",
                    active
                      ? "border-[#161513] bg-[#161513] text-[#FCF200]"
                      : "border-black/[0.1] bg-[#F7F5F0] text-[#161513] hover:border-black/[0.24] hover:bg-white"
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
          <span className="mb-2 block text-xs font-medium text-[#161513]">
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
                    "h-9 rounded-lg border px-4 text-xs font-medium transition-colors duration-150",
                    active
                      ? "border-[#161513] bg-[#FCF200] text-[#0C0B0A]"
                      : "border-black/[0.1] bg-[#F7F5F0] text-[#161513] hover:border-black/[0.24] hover:bg-white"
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
          <label htmlFor="ap-idea" className="mb-1.5 block text-xs font-medium text-[#161513]">
            ¿Qué tema, metodología o historia quieres escribir? *
          </label>
          <textarea
            id="ap-idea"
            rows={3}
            required
            placeholder="Cuéntanos en pocas líneas la idea central de tu libro y a qué lector quieres llegar"
            value={bookIdea}
            onChange={(e) => setBookIdea(e.target.value)}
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
              de Mentes Maestras Editorial.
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
        <span className="text-xs text-[#736E66]">
          Al enviar generamos tu ficha de autor para WhatsApp o correo.
        </span>
        <MagneticButton type="submit" variant="gold">
          Perfilar mi proyecto editorial →
        </MagneticButton>
      </div>
    </form>
  );
}
