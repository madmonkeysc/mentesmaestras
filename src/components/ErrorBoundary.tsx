import React from "react";
import { MM_DATA } from "@/data/editorialData";
import { waLink } from "@/lib/utils";

interface ErrorBoundaryState {
  hasError: boolean;
}

/**
 * Límite de errores de React para evitar pantallas en blanco en producción
 * y ofrecer recuperación inmediata o contacto directo por WhatsApp.
 */
export class ErrorBoundary extends React.Component<
  React.PropsWithChildren,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch() {
    // Mantiene la interfaz protegida sin exponer trazas internas en DOM.
  }

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <section className="bg-[#F7F5F0] py-24 text-[#161513]">
        <div className="container mx-auto max-w-xl rounded-2xl border border-black/[0.08] bg-white p-8 text-center">
          <span className="inline-block rounded-md bg-[#FCF200] px-2.5 py-0.5 font-mono text-xs font-medium text-[#0C0B0A]">
            Recuperación editorial
          </span>
          <h1 className="mt-4 font-display text-3xl font-medium leading-tight text-[#161513]">
            Ocurrió un inconveniente al mostrar esta vista
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#55514B]">
            Puedes recargar la página o escribirnos directamente por WhatsApp para continuar tu
            atención con {MM_DATA.brand.name}.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex h-10 items-center rounded-lg bg-[#0C0B0A] px-5 text-sm font-medium text-white transition-colors hover:bg-[#1E1D1B]"
            >
              Recargar página
            </button>
            <a
              href={waLink(
                "Hola Mentes Maestras Editorial, necesito ayuda para continuar en el sitio web.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center rounded-lg border border-black/[0.14] px-5 text-sm font-medium text-[#161513] transition-colors hover:bg-black/[0.04]"
            >
              WhatsApp Editorial ↗
            </a>
          </div>
        </div>
      </section>
    );
  }
}
