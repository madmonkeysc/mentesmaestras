import { TestimonialGlobe } from "@/components/ui/testimonial-globe";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { GLOBE_TESTIMONIALS } from "@/data/globeTestimonials";

export function AuthorTestimonialsGlobe() {
  return (
    <section
      id="testimonios-autores"
      data-character-pose="singing"
      data-character-theme="light"
      data-character-tip="Leyendo..."
      className="border-b border-black/10 bg-white py-12 text-[#0A0A0E] sm:py-16"
    >
      <TestimonialGlobe
        items={GLOBE_TESTIMONIALS}
        eyebrow="Voces del sello · Presencia internacional"
        heading="Autores y coautores publicados en México, Colombia y Argentina."
        caption="Gira el globo o selecciona cualquier pin para leer la experiencia de nuestra comunidad real en 3 países de Latinoamérica."
        autoRotate
        autoplay
        interval={4800}
        size={440}
        className="bg-transparent"
        action={
          <MagneticButton to="/diagnostico?preset=coautoria" variant="gold" size="sm">
            Súmate como autor →
          </MagneticButton>
        }
      />
    </section>
  );
}
