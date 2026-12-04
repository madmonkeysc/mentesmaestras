import { useState } from "react";
import { Link } from "react-router-dom";
import { MM_DATA } from "@/data/editorialData";
import { hasCrmWebhook, submitEditorialLead } from "@/lib/leadCapture";
import { waLink } from "@/lib/utils";
import { PushpinTearFooter } from "@/components/ui/pushpin-tear-footer";

export function Footer() {
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(null);

  return (
    <div className="w-full border-t border-white/[0.08] bg-[#0C0B0A]">
      <PushpinTearFooter
        brand={
          <img
            src="/assets/img/logo-dark.png"
            alt="Mentes Maestras Editorial"
            className="block w-auto object-contain"
          />
        }
        name="sello editorial independiente"
        logoHref="/"
        logo={
          <img
            src="/assets/img/logo-white.png"
            alt="Mentes Maestras Editorial"
            className="h-[1.85em] w-auto object-contain"
          />
        }
        sheet="#0C0B0A"
        pinColor="#262421"
        sheetInk="#F3F1EC"
        paper="#F7F5F0"
        paperInk="#161513"
        liveDotColor="#FCF200"
        seed={23}
        height="clamp(660px, 88svh, 860px)"
        fontSans='"Inter", system-ui, -apple-system, sans-serif'
        email={MM_DATA.contact.email}
        newsletter={{
          label: "novedades y convocatorias editoriales",
          placeholder: "tu@correo.com",
        }}
        status={{
          label: "convocatoria abierta · 100 mujeres",
          href: "/100-mujeres",
        }}
        mark="QRO / 2026"
        timeZone="America/Mexico_City"
        timeLabel="MX"
        socials={[
          { icon: "chat", label: "WhatsApp Editorial", href: MM_DATA.contact.social.whatsapp },
          { icon: "linkedin", label: "LinkedIn", href: MM_DATA.contact.social.linkedinFounder },
          { icon: "globe", label: "Tienda en línea", href: MM_DATA.contact.storeUrl },
        ]}
        columns={[
          {
            title: "explora",
            links: [
              { label: "100 Mujeres", href: "/100-mujeres" },
              { label: "Renuncia (10 Autores)", href: "/renuncia" },
              { label: "¡Fracasa! (10 Autores)", href: "/fracasa" },
              { label: "Sello Editorial", href: "/sello-editorial" },
              { label: "Coautorías", href: "/se-autor" },
            ],
            cta: { label: "catálogo", href: "/catalogo" },
          },
          {
            title: "autores",
            links: [
              { label: "Tienda Online ↗", href: MM_DATA.contact.storeUrl },
              { label: "Diagnóstico", href: "/diagnostico" },
              { label: "Guías Editoriales", href: "/guias" },
              { label: "Contacto", href: "/contacto" },
            ],
            cta: { label: "hablemos", href: MM_DATA.contact.social.whatsapp },
          },
        ]}
        chat={{
          label: "whatsapp",
          href: MM_DATA.contact.social.whatsapp,
        }}
        sideLinks={[
          { icon: "shield", label: "privacidad", href: "/privacidad" },
          { icon: "doc", label: "reembolsos", href: "/reembolsos" },
        ]}
        centerLink={{ icon: "doc", label: "términos y condiciones", href: "/terminos" }}
        copyright={`© ${MM_DATA.brand.year} ${MM_DATA.brand.name}`}
        credit="Corregidora, Querétaro · México"
        handle={{
          label: MM_DATA.contact.whatsappDisplay,
          href: MM_DATA.contact.social.whatsapp,
        }}
        onSubscribe={(subscriberEmail) => {
          submitEditorialLead({
            source: "footer-newsletter",
            email: subscriberEmail,
          });
          setSubscribedEmail(subscriberEmail);
        }}
      />

      {subscribedEmail && !hasCrmWebhook() && (
        <div
          role="status"
          className="border-t border-white/[0.08] bg-[#171615] py-3.5 text-xs text-[#EDEAE2]"
        >
          <div className="container mx-auto flex max-w-[1200px] flex-wrap items-center justify-center gap-x-4 gap-y-2 px-5 text-center">
            <span>
              Suscripción registrada para{" "}
              <strong className="font-medium text-white">{subscribedEmail}</strong>. Confirmar envío
              directo:
            </span>
            <a
              href={`mailto:${MM_DATA.contact.email}?subject=${encodeURIComponent("Alta al newsletter editorial")}&body=${encodeURIComponent(`Hola Mentes Maestras Editorial, deseo recibir novedades y convocatorias en: ${subscribedEmail}`)}`}
              className="font-medium text-[#FCF200] underline underline-offset-4 hover:text-white"
            >
              Confirmar alta por correo →
            </a>
            <a
              href={waLink(
                `Hola Mentes Maestras Editorial, me suscribí al boletín con el correo ${subscribedEmail}.`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#C8C3B9] underline underline-offset-4 hover:text-white"
            >
              O por WhatsApp ↗
            </a>
          </div>
        </div>
      )}

      <div className="border-t border-white/[0.08] bg-[#0C0B0A] py-5 pb-16 text-xs text-[#ABA69D] sm:pb-6 sm:text-sm">
        <div className="container mx-auto flex max-w-[1200px] flex-col items-center justify-center gap-3 px-5 text-center">
          <span>
            © {MM_DATA.brand.year} {MM_DATA.brand.name} · Operado por{" "}
            {MM_DATA.brand.legalName} · Comercialización editorial exclusiva en línea y físico.
          </span>
          <nav className="flex flex-wrap items-center justify-center gap-5" aria-label="Enlaces legales">
            <Link
              to="/terminos"
              className="font-medium text-[#F3F1EC] underline decoration-white/30 underline-offset-4 transition-colors duration-150 hover:text-[#FCF200] hover:decoration-[#FCF200]"
            >
              Términos y Condiciones
            </Link>
            <Link
              to="/reembolsos"
              className="font-medium text-[#F3F1EC] underline decoration-white/30 underline-offset-4 transition-colors duration-150 hover:text-[#FCF200] hover:decoration-[#FCF200]"
            >
              Política de Reembolso
            </Link>
            <Link
              to="/privacidad"
              className="font-medium text-[#F3F1EC] underline decoration-white/30 underline-offset-4 transition-colors duration-150 hover:text-[#FCF200] hover:decoration-[#FCF200]"
            >
              Política de Privacidad
            </Link>
          </nav>
        </div>
      </div>
    </div>
  );
}
