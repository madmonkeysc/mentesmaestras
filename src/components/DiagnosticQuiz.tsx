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
      <div className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-[0_20px_50px_rgba(7,7,9,0.07)] sm:p-8">
        <div className="mb-6">
          <div className="mb-2 flex items-center justify-between font-mono text-xs font-bold uppercase tracking-wider text-[#0A0A0E]">
            <span>Diagnóstico completado</span>
            <span>100%</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-black/10">
            <div className="h-full w-full rounded-full bg-gradient-to-r from-[#0A0A0E] via-[#43434D] to-[#FCF200]" />
          </div>
        </div>

        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <span className="inline-block rounded-full border border-black/15 bg-[#FCF200] px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-[#0A0A0E]">
            {rec.badge}
          </span>
          <h3 className="font-display text-2xl font-extrabold text-[#0A0A0E] sm:text-3xl">
            {rec.title}
          </h3>
          <p className="text-sm leading-relaxed text-[#43434D] sm:text-base">{rec.summary}</p>
          <p className="rounded-xl border border-black/10 bg-[#F7F7F9] p-4 text-sm text-[#0A0A0E]">
            <strong>Opción destacada para {state.lead.name}:</strong> {rec.suggestedCollection}
          </p>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-[#0A0A0E]">
              Tus próximos 3 pasos recomendados:
            </h4>
            <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-sm text-[#43434D]">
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
              className="rounded-full border border-black/15 px-4 py-2 text-xs font-bold text-[#43434D] transition-colors hover:border-black/40 hover:text-[#0A0A0E]"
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
    <div className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-[0_20px_50px_rgba(7,7,9,0.07)] sm:p-8">
      <div className="mb-6">
        <div className="mb-2 flex items-center justify-between font-mono text-xs font-bold uppercase tracking-wider text-[#6C6C78]">
          <span>
            Paso {state.step + 1} de {totalSteps}
          </span>
          <span className="text-[#0A0A0E]">{pct}%</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-black/10">
          <motion.div
            animate={{ width: `${pct}%` }}
            transition={{ type: "spring", stiffness: 160, damping: 24 }}
            className="h-full rounded-full bg-gradient-to-r from-[#0A0A0E] via-[#43434D] to-[#FCF200]"
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        {currentQuestion ? (
          <motion.div
            key={currentQuestion.id}
            initial={prefersReduced ? false : { opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, x: -16 }}
            transition={{ duration: 0.22 }}
          >
            <h3 className="font-display text-2xl font-extrabold text-[#0A0A0E]">
              {currentQuestion.question}
            </h3>
            <p className="mt-1.5 text-sm text-[#43434D]">{currentQuestion.subtitle}</p>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {currentQuestion.options.map((opt) => {
                const selected = state.answers[currentQuestion.id] === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setAnswer(currentQuestion.id, opt.value)}
                    className={`rounded-2xl border p-4 text-left transition-all ${
                      selected
                        ? "border-[#0A0A0E] bg-[#FCF200]/20 ring-2 ring-[#FCF200]"
                        : "border-black/15 bg-[#F7F7F9] hover:border-[#0A0A0E] hover:bg-white"
                    }`}
                  >
                    <strong className="block font-display text-base font-bold text-[#0A0A0E]">
                      {opt.title}
                    </strong>
                    <span className="mt-1 block text-xs leading-relaxed text-[#43434D]">
                      {opt.desc}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 flex items-center justify-between gap-4 border-t border-black/10 pt-4">
              <button
                type="button"
                disabled={state.step === 0}
                onClick={() => setStep(state.step - 1)}
                className="rounded-full border border-black/15 px-4 py-2 text-xs font-bold text-[#0A0A0E] transition-colors hover:bg-black/5 disabled:opacity-35"
              >
                ← Anterior
              </button>
              <span className="text-xs text-[#6C6C78]">Selecciona una opción para continuar</span>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="quiz-lead"
            initial={prefersReduced ? false : { opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, x: -16 }}
            transition={{ duration: 0.22 }}
            onSubmit={handleLeadSubmit}
            noValidate
          >
            <h3 className="font-display text-2xl font-extrabold text-[#0A0A0E]">
              Último paso: recibe tu diagnóstico editorial personalizado
            </h3>
            <p className="mt-1.5 text-sm text-[#43434D]">
              Al completar estos datos generamos tu hoja de ruta y preparamos tu consulta directa
              sin compromiso.
            </p>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="q-name" className="mb-1 block text-xs font-bold text-[#0A0A0E]">
                  Nombre completo *
                </label>
                <input
                  id="q-name"
                  type="text"
                  required
                  placeholder="Ej. Alejandro Ríos"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl border border-black/15 bg-[#F7F7F9] px-3.5 py-2.5 text-sm text-[#0A0A0E] transition-colors focus:border-[#0A0A0E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FCF200]/55"
                />
              </div>
              <div>
                <label htmlFor="q-email" className="mb-1 block text-xs font-bold text-[#0A0A0E]">
                  Correo electrónico *
                </label>
                <input
                  id="q-email"
                  type="email"
                  required
                  placeholder="tu@correo.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-black/15 bg-[#F7F7F9] px-3.5 py-2.5 text-sm text-[#0A0A0E] transition-colors focus:border-[#0A0A0E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FCF200]/55"
                />
              </div>
              <div>
                <label htmlFor="q-wa" className="mb-1 block text-xs font-bold text-[#0A0A0E]">
                  WhatsApp (opcional)
                </label>
                <input
                  id="q-wa"
                  type="tel"
                  placeholder="+52 55 0000 0000"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  className="w-full rounded-xl border border-black/15 bg-[#F7F7F9] px-3.5 py-2.5 text-sm text-[#0A0A0E] transition-colors focus:border-[#0A0A0E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FCF200]/55"
                />
              </div>
              <div>
                <label htmlFor="q-notes" className="mb-1 block text-xs font-bold text-[#0A0A0E]">
                  Tema tentativo de tu libro o capítulo
                </label>
                <input
                  id="q-notes"
                  type="text"
                  placeholder="Ej. Liderazgo, finanzas, historia personal..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full rounded-xl border border-black/15 bg-[#F7F7F9] px-3.5 py-2.5 text-sm text-[#0A0A0E] transition-colors focus:border-[#0A0A0E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FCF200]/55"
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
                className="mt-3 rounded-xl border border-[#0A0A0E] bg-[#FCF200]/25 px-3.5 py-2 text-xs font-bold text-[#0A0A0E]"
              >
                {error}
              </p>
            )}

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-black/10 pt-4">
              <button
                type="button"
                onClick={() => setStep(state.step - 1)}
                className="rounded-full border border-black/15 px-4 py-2 text-xs font-bold text-[#0A0A0E] transition-colors hover:bg-black/5"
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
