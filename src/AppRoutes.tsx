import { Navigate, Route, Routes } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { CartProvider } from "@/context/CartContext";
import { QuizProvider } from "@/context/QuizContext";
import { CienMujeresModalProvider } from "@/context/CienMujeresModalContext";
import { Layout } from "@/components/Layout";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { HomePage } from "@/pages/HomePage";
import { SelloEditorialPage } from "@/pages/SelloEditorialPage";
import { SeAutorPage } from "@/pages/SeAutorPage";
import { CienMujeresPage } from "@/pages/CienMujeresPage";
import { RenunciaPage } from "@/pages/RenunciaPage";
import { FracasaPage } from "@/pages/FracasaPage";
import { CatalogoPage } from "@/pages/CatalogoPage";
import { GuiasPage } from "@/pages/GuiasPage";
import { DiagnosticoPage } from "@/pages/DiagnosticoPage";
import { ContactoPage } from "@/pages/ContactoPage";
import { PrivacidadPage } from "@/pages/PrivacidadPage";
import { ReembolsosPage } from "@/pages/ReembolsosPage";
import { TerminosPage } from "@/pages/TerminosPage";

function NotFoundPage() {
  return (
    <section className="bg-white py-24 text-[#161513]">
      <div className="container mx-auto max-w-2xl px-5 text-center">
        <span className="inline-block rounded-md border border-black/[0.1] bg-[#FCF200] px-2.5 py-0.5 font-mono text-xs font-medium text-[#0C0B0A]">
          Error 404
        </span>
        <h1 className="mt-4 font-display text-[clamp(2rem,4.5vw,3.4rem)] font-medium leading-[1.08]">
          No encontramos esa página en el catálogo editorial
        </h1>
        <p className="mt-3 text-base text-[#55514B]">
          Puedes volver al inicio, explorar las obras publicadas o realizar tu diagnóstico de autor en
          60 segundos.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <MagneticButton to="/" variant="gold">
            Volver al inicio →
          </MagneticButton>
          <MagneticButton to="/catalogo" variant="primary">
            Ver catálogo completo
          </MagneticButton>
          <MagneticButton to="/100-mujeres" variant="outline">
            100 Mujeres Cambiando el Mundo
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}

export function AppShell() {
  return (
    <MotionConfig reducedMotion="user">
      <CartProvider>
        <QuizProvider>
          <CienMujeresModalProvider>
            <Layout>
              <ErrorBoundary>
                <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/sello-editorial" element={<SelloEditorialPage />} />
                <Route path="/se-autor" element={<SeAutorPage />} />
                <Route path="/100-mujeres" element={<CienMujeresPage />} />
                <Route path="/renuncia" element={<RenunciaPage />} />
                <Route path="/fracasa" element={<FracasaPage />} />
                <Route path="/catalogo" element={<CatalogoPage />} />
                <Route path="/guias" element={<GuiasPage />} />
                <Route path="/diagnostico" element={<DiagnosticoPage />} />
                <Route path="/contacto" element={<ContactoPage />} />
                <Route path="/privacidad" element={<PrivacidadPage />} />
                <Route path="/reembolsos" element={<ReembolsosPage />} />
                <Route path="/terminos" element={<TerminosPage />} />

                {/* Compatibilidad con rutas .html legadas */}
                <Route path="/index.html" element={<Navigate to="/" replace />} />
                <Route
                  path="/sello-editorial.html"
                  element={<Navigate to="/sello-editorial" replace />}
                />
                <Route path="/se-autor.html" element={<Navigate to="/se-autor" replace />} />
                <Route path="/renuncia.html" element={<Navigate to="/renuncia" replace />} />
                <Route
                  path="/renuncia-somos-recursos-humanos"
                  element={<Navigate to="/renuncia" replace />}
                />
                <Route path="/fracasa.html" element={<Navigate to="/fracasa" replace />} />
                <Route
                  path="/fracasa-porque-el-exito-comienza-con-un-tropiezo"
                  element={<Navigate to="/fracasa" replace />}
                />
                <Route
                  path="/fracasa-porque-el-exito-comienza-con-un-tropiezo1"
                  element={<Navigate to="/fracasa" replace />}
                />
                <Route path="/catalogo.html" element={<Navigate to="/catalogo" replace />} />
                <Route path="/guias.html" element={<Navigate to="/guias" replace />} />
                <Route path="/diagnostico.html" element={<Navigate to="/diagnostico" replace />} />
                <Route path="/contacto.html" element={<Navigate to="/contacto" replace />} />
                <Route path="/privacidad.html" element={<Navigate to="/privacidad" replace />} />
                <Route path="/reembolsos.html" element={<Navigate to="/reembolsos" replace />} />
                <Route path="/terminos.html" element={<Navigate to="/terminos" replace />} />
                <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </ErrorBoundary>
            </Layout>
          </CienMujeresModalProvider>
        </QuizProvider>
      </CartProvider>
    </MotionConfig>
  );
}
