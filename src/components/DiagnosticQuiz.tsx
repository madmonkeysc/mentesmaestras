import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MM_DATA } from "@/data/editorialData";
import { useQuiz } from "@/context/QuizContext";
import { submitEditorialLead } from "@/lib/leadCapture";
import { validEmail, waLink } from "@/lib/utils";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function DiagnosticQuiz() {
  const { state, setAnswer, setStep, completeWithLead, resetQuiz } = useQuiz();
  const prefersReduced = useReducedMotion();

  const [name, setName] = useState(state.lead.name);
  const [email, setEmail] = useState(state.lead.email);
  const [whatsapp, setWhatsapp] = useState(state.lead.whatsapp);
  const [notes, setNotes] = useState(state.lead.notes);
  const [privacy, setPrivacy] = useState(state.lead.privacy);
  const [error, setError] = useState("");

  useEffect(() => {
    setName(state.lead.name);
    setEmail(state.lead.email);
    setWhatsapp(state.lead.whatsapp);
    setNotes(state.lead.notes);
    setPrivacy(state.lead.privacy);
  }, [state.lead]);

  const totalSteps = MM_DATA.quiz.steps.length + 1;
  const pct = state.completed ? 100 : Math.round(((state.step + 1) / totalSteps) * 100);

  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    if (cleanName.length < 2) {
      setError("Por favor escribe tu nombre completo.");
      return;
    }
    if (!validEmail(cleanEmail)) {
      setError("Por favor ingresa un correo electrónico válido.");
      return;
    }
    if (!privacy) {
      setError("Debes aceptar los Términos y Condiciones, Política de Reembolso y Privacidad para continuar.");
      return;
    }
    setError("");
    completeWithLead({
      name: cleanName,
      email: cleanEmail,
      whatsapp: whatsapp.trim(),
      notes: notes.trim(),
      privacy,
    });
    const evaluated = MM_DATA.quiz.evaluate(state.answers);
    submitEditorialLead({
      source: "diagnostico",
      fullName: cleanName,
      email: cleanEmail,
      whatsapp: whatsapp.trim(),
      meta: {
        routeId: evaluated.routeId,
        suggestedRoute: evaluated.title,
        goal: state.answers.goal,
        stage: state.answers.stage,
        focus: state.answers.focus,
        timeline: state.answers.timeline,
        notes: notes.trim(),
      },
    });
  };

  if (state.completed) {
    const rec = MM_DATA.quiz.evaluate(state.answers);
    const selectedCollabObj = MM_DATA.collaborativeBooks.find(
      (b) => b.id === (state.answers.collabInterest || rec.suggestedBookId)
    );
    const summaryMsg = [
      "Hola Mentes Maestras, completé el Diagnóstico de Autor:",
      `• Nombre: ${state.lead.name}`,
      `• Correo: ${state.lead.email}`,
      state.lead.whatsapp ? `• WhatsApp: ${state.lead.whatsapp}` : null,
      `• Ruta sugerida: ${rec.title}`,
      `• Objetivo: ${state.answers.goal || "Por definir"}`,
      `• Etapa actual: ${state.answers.stage || "Por definir"}`,
      `• Enfoque temático: ${state.answers.focus || "Por definir"}`,
      selectedCollabObj ? `• Colección sugerida: ${selectedCollabObj.title}` : null,
      state.lead.notes ? `• Nota adicional: ${state.lead.notes}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    return (
      <div className="rounded-2xl border border-black/[0.08] bg-white p-6 sm:p-8">
        <div className="mb-6">
          <div className="mb-2 flex items-center justify-between font-mono text-xs font-medium text-[#161513]">
            <span>Diagnóstico completado</span>
            <span className="tabular-nums">100%</span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-black/[0.08]">
            <div className="h-full w-full rounded-full bg-[#161513]" />
          </div>
        </div>

        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-4"
        >
          <span className="inline-block rounded-md border border-black/[0.08] bg-[#FCF200] px-2.5 py-0.5 font-mono text-xs font-medium text-[#0C0B0A]">
            {rec.badge}
          </span>
          <h3 className="font-display text-2xl font-medium text-[#161513] sm:text-3xl">
            {rec.title}
          </h3>
          <p className="text-sm leading-relaxed text-[#55514B] sm:text-base">{rec.summary}</p>
          <p className="rounded-xl border border-black/[0.08] bg-[#F7F5F0] p-4 text-sm text-[#161513]">
            <strong className="font-medium">Opción destacada para {state.lead.name}:</strong> {rec.suggestedCollection}
          </p>

          <div>
            <h4 className="font-mono text-xs font-medium text-[#736E66]">
              Tus próximos 3 pasos recomendados
            </h4>
            <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-sm text-[#55514B]">
              {rec.steps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          </div>

          <div className="flex flex-wrap gap-3 pt-4">
            <MagneticButton
              href={waLink(summaryMsg)}
              target="_blank"
              rel="noopener noreferrer"
              variant="gold"
            >
              {rec.primaryActionText}
            </MagneticButton>
            <MagneticButton
              to={rec.secondaryUrl}
              variant="primary"
            >
              {rec.secondaryLabel} →
            </MagneticButton>
            {selectedCollabObj && (
              <MagneticButton
                href={selectedCollabObj.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="outline"
                size="sm"
              >
                Descargar ficha: {selectedCollabObj.title}
              </MagneticButton>
            )}
            <button
              type="button"
              onClick={resetQuiz}
              className="h-9 rounded-lg border border-black/[0.12] px-4 text-xs font-medium text-[#55514B] transition-colors duration-150 hover:border-black/[0.24] hover:text-[#161513]"
            >
              Volver a responder
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  const currentQuestion =
    state.step < MM_DATA.quiz.steps.length ? MM_DATA.quiz.steps[state.step] : null;

  return (
    <div className="rounded-2xl border border-black/[0.08] bg-white p-6 sm:p-8">
      <div className="mb-6">
        <div className="mb-2 flex items-center justify-between font-mono text-xs text-[#736E66]">
          <span className="tabular-nums">
            Paso {state.step + 1} de {totalSteps}
          </span>
          <span className="font-medium tabular-nums text-[#161513]">{pct}%</span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-black/[0.08]">
          <motion.div
            animate={{ width: `${pct}%` }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="h-full rounded-full bg-[#161513]"
          />
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {currentQuestion ? (
          <motion.div
            key={currentQuestion.id}
            initial={prefersReduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <h3 className="font-display text-2xl font-medium text-[#161513]">
              {currentQuestion.question}
            </h3>
            <p className="mt-1.5 text-sm text-[#55514B]">{currentQuestion.subtitle}</p>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {currentQuestion.options.map((opt) => {
                const selected = state.answers[currentQuestion.id] === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setAnswer(currentQuestion.id, opt.value)}
                    className={`rounded-xl border p-4 text-left transition-colors duration-150 ${
                      selected
                        ? "border-[#161513] bg-[#FCF200]/20"
                        : "border-black/[0.1] bg-[#F7F5F0] hover:border-black/[0.24] hover:bg-white"
                    }`}
                  >
                    <strong className="block font-sans text-base font-medium text-[#161513]">
                      {opt.title}
                    </strong>
                    <span className="mt-1 block text-xs leading-relaxed text-[#55514B]">
                      {opt.desc}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 flex items-center justify-between gap-4 border-t border-black/[0.08] pt-4">
              <button
                type="button"
                disabled={state.step === 0}
                onClick={() => setStep(state.step - 1)}
                className="h-9 rounded-lg border border-black/[0.12] px-4 text-xs font-medium text-[#161513] transition-colors duration-150 hover:bg-black/[0.04] disabled:opacity-35"
              >
                ← Anterior
              </button>
              <span className="text-xs text-[#736E66]">Selecciona una opción para continuar</span>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="quiz-lead"
            initial={prefersReduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onSubmit={handleLeadSubmit}
            noValidate
          >
            <h3 className="font-display text-2xl font-medium text-[#161513]">
              Último paso: recibe tu diagnóstico editorial personalizado
            </h3>
            <p className="mt-1.5 text-sm text-[#55514B]">
              Al completar estos datos generamos tu hoja de ruta y preparamos tu consulta directa
              sin compromiso.
            </p>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="q-name" className="mb-1.5 block text-xs font-medium text-[#161513]">
                  Nombre completo *
                </label>
                <input
                  id="q-name"
                  type="text"
                  required
                  placeholder="Ej. Alejandro Ríos"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="h-11 w-full rounded-lg border border-black/[0.12] bg-[#F7F5F0] px-3.5 text-sm text-[#161513] transition-colors duration-150 focus:border-[#161513] focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="q-email" className="mb-1.5 block text-xs font-medium text-[#161513]">
                  Correo electrónico *
                </label>
                <input
                  id="q-email"
                  type="email"
                  required
                  placeholder="tu@correo.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-11 w-full rounded-lg border border-black/[0.12] bg-[#F7F5F0] px-3.5 text-sm text-[#161513] transition-colors duration-150 focus:border-[#161513] focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="q-wa" className="mb-1.5 block text-xs font-medium text-[#161513]">
                  WhatsApp (opcional)
                </label>
                <input
                  id="q-wa"
                  type="tel"
                  placeholder="+52 55 0000 0000"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  className="h-11 w-full rounded-lg border border-black/[0.12] bg-[#F7F5F0] px-3.5 text-sm text-[#161513] transition-colors duration-150 focus:border-[#161513] focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="q-notes" className="mb-1.5 block text-xs font-medium text-[#161513]">
                  Tema tentativo de tu libro o capítulo
                </label>
                <input
                  id="q-notes"
                  type="text"
                  placeholder="Ej. Liderazgo, finanzas, historia personal"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="h-11 w-full rounded-lg border border-black/[0.12] bg-[#F7F5F0] px-3.5 text-sm text-[#161513] transition-colors duration-150 focus:border-[#161513] focus:bg-white focus:outline-none"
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
                className="mt-3 rounded-lg border border-[#DC2626]/30 bg-[#DC2626]/5 px-3.5 py-2 text-xs font-medium text-[#DC2626]"
              >
                {error}
              </p>
            )}

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-black/[0.08] pt-4">
              <button
                type="button"
                onClick={() => setStep(state.step - 1)}
                className="h-9 rounded-lg border border-black/[0.12] px-4 text-xs font-medium text-[#161513] transition-colors duration-150 hover:bg-black/[0.04]"
              >
                ← Anterior
              </button>
              <MagneticButton type="submit" variant="gold">
                Ver mi resultado recomendado →
              </MagneticButton>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
