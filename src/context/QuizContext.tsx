import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { QuizAnswers } from "@/data/editorialData";

export interface QuizLead {
  name: string;
  email: string;
  whatsapp: string;
  notes: string;
  privacy: boolean;
}

export interface QuizState {
  step: number;
  answers: QuizAnswers;
  lead: QuizLead;
  completed: boolean;
}

const QUIZ_STORAGE_KEY = "mm_diagnostico_v1";

const DEFAULT_STATE: QuizState = {
  step: 0,
  answers: {
    goal: "",
    stage: "",
    focus: "",
    timeline: "",
    collabInterest: "",
  },
  lead: {
    name: "",
    email: "",
    whatsapp: "",
    notes: "",
    privacy: false,
  },
  completed: false,
};

interface QuizContextValue {
  state: QuizState;
  setAnswer: (key: keyof QuizAnswers, value: string) => void;
  setStep: (step: number) => void;
  completeWithLead: (lead: QuizLead) => void;
  applyPreset: (preset: string, collabId?: string) => void;
  prefillFromSimulator: (payload: {
    author: string;
    title: string;
    subtitle: string;
    editionLabel: string;
  }) => void;
  resetQuiz: () => void;
}

const QuizContext = createContext<QuizContextValue | null>(null);

export function QuizProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<QuizState>(() => {
    try {
      const saved = localStorage.getItem(QUIZ_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.answers) {
          return {
            ...DEFAULT_STATE,
            ...parsed,
            answers: { ...DEFAULT_STATE.answers, ...parsed.answers },
            lead: { ...DEFAULT_STATE.lead, ...parsed.lead },
          };
        }
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_STATE;
  });

  useEffect(() => {
    try {
      localStorage.setItem(QUIZ_STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage errors
    }
  }, [state]);

  const setAnswer = useCallback((key: keyof QuizAnswers, value: string) => {
    setState((prev) => ({
      ...prev,
      answers: { ...prev.answers, [key]: value },
      step: Math.min(4, prev.step + 1),
    }));
  }, []);

  const setStep = useCallback((step: number) => {
    setState((prev) => ({ ...prev, step: Math.max(0, Math.min(4, step)) }));
  }, []);

  const completeWithLead = useCallback((lead: QuizLead) => {
    setState((prev) => ({
      ...prev,
      lead,
      completed: true,
    }));
  }, []);

  const applyPreset = useCallback((preset: string, collabId = "") => {
    setState((prev) => {
      const next: QuizState = {
        ...prev,
        completed: false,
        answers: { ...prev.answers },
      };
      if (preset === "idea") {
        next.answers.stage = "idea";
        next.step = 0;
      } else if (preset === "borrador") {
        next.answers.stage = "borrador";
        next.answers.goal = "autoridad";
        next.step = 2;
      } else if (preset === "coautoria") {
        next.answers.goal = "coautoria";
        next.answers.stage = "capitulo";
        if (collabId) next.answers.collabInterest = collabId;
        next.step = 2;
      }
      return next;
    });
  }, []);

  const prefillFromSimulator = useCallback(
    (payload: { author: string; title: string; subtitle: string; editionLabel: string }) => {
      setState((prev) => ({
        ...prev,
        completed: false,
        step: prev.completed ? 0 : prev.step,
        lead: {
          ...prev.lead,
          name:
            payload.author && payload.author !== "Tu Nombre Aquí"
              ? payload.author
              : prev.lead.name,
          notes: `Idea de libro (${payload.editionLabel}): "${payload.title}" — ${payload.subtitle}`,
        },
      }));
    },
    []
  );

  const resetQuiz = useCallback(() => {
    setState((prev) => ({
      step: 0,
      answers: { goal: "", stage: "", focus: "", timeline: "", collabInterest: "" },
      lead: {
        name: prev.lead.name,
        email: prev.lead.email,
        whatsapp: prev.lead.whatsapp,
        notes: "",
        privacy: prev.lead.privacy,
      },
      completed: false,
    }));
  }, []);

  return (
    <QuizContext.Provider
      value={{
        state,
        setAnswer,
        setStep,
        completeWithLead,
        applyPreset,
        prefillFromSimulator,
        resetQuiz,
      }}
    >
      {children}
    </QuizContext.Provider>
  );
}

export function useQuiz() {
  const ctx = useContext(QuizContext);
  if (!ctx) throw new Error("useQuiz must be used inside QuizProvider");
  return ctx;
}
