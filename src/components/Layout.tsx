import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollProgressBar } from "@/components/ui/ScrollProgressBar";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { ConsentBanner } from "@/components/ConsentBanner";
import { CartDrawer } from "@/components/CartDrawer";
import { CienMujeresModal } from "@/components/CienMujeresModal";
import { SeoHead } from "@/components/SeoHead";

export function Layout({ children }: { children: React.ReactNode }) {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace(/^#/, "");
      const id = window.setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 80);
      return () => window.clearTimeout(id);
    }

    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname, hash]);

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-full focus:bg-[#FCF200] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-[#0A0A0E] focus:shadow-lg"
      >
        Saltar al contenido principal
      </a>
      <SeoHead />
      <ScrollProgressBar />
      <FloatingWhatsApp />
      <ConsentBanner />

      <Navbar />
      <main id="contenido-principal" className="flex-1">
        {children}
      </main>
      <Footer />
      <CartDrawer />
      <CienMujeresModal />
    </div>
  );
}
