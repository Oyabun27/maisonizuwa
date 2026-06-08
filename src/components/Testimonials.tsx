import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Quote, Star } from "lucide-react";
import Autoplay from "embla-carousel-autoplay";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    name: "Aïcha D.",
    city: "Montréal",
    text: "Le beurre de karité est d'une qualité exceptionnelle. Ma peau n'a jamais été aussi douce. Maison Izuwa est devenue ma référence.",
    rating: 5,
  },
  {
    name: "Karim B.",
    city: "Paris",
    text: "Coffret reçu en cadeau, emballage somptueux et produits authentiques. On sent le savoir-faire à chaque détail.",
    rating: 5,
  },
  {
    name: "Linda M.",
    city: "Toronto",
    text: "Le bissap est divin, parfumé comme à la maison. Livraison rapide et soignée. Bravo !",
    rating: 5,
  },
  {
    name: "Sophie R.",
    city: "Lyon",
    text: "Une vraie immersion dans l'Afrique premium. L'huile de baobab a transformé ma routine soin.",
    rating: 5,
  },
  {
    name: "Mamadou S.",
    city: "Bruxelles",
    text: "Service client au top, produits fidèles aux saveurs de chez nous. Je recommande les yeux fermés.",
    rating: 5,
  },
];

export function Testimonials() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".tm-anim", {
        opacity: 0,
        y: 30,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 80%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="relative bg-secondary/40 py-20 md:py-28 overflow-hidden">
      <div className="absolute inset-0 opacity-30 pointer-events-none" style={{ backgroundImage: "radial-gradient(circle at 80% 20%, oklch(0.82 0.135 85 / 0.3), transparent 60%)" }} />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="text-center mb-12">
          <p className="tm-anim text-xs uppercase tracking-[0.3em] text-accent font-semibold">Témoignages</p>
          <h2 className="tm-anim font-display text-3xl md:text-5xl font-semibold text-primary mt-3">
            Ils nous font confiance
          </h2>
        </div>

        <div className="tm-anim">
          <Carousel
            opts={{ align: "start", loop: true }}
            plugins={[Autoplay({ delay: 1000, stopOnInteraction: false, stopOnMouseEnter: true })]}
          >
            <CarouselContent>
              {testimonials.map((t, i) => (
                <CarouselItem key={i} className="md:basis-1/2 lg:basis-1/3">
                  <div className="h-full bg-card rounded-2xl p-7 shadow-soft hover:shadow-warm transition-shadow border border-border relative">
                    <Quote className="absolute top-5 right-5 h-8 w-8 text-accent/20" />
                    <div className="flex gap-0.5 mb-4">
                      {Array.from({ length: t.rating }).map((_, idx) => (
                        <Star key={idx} className="h-4 w-4 fill-gold text-gold" />
                      ))}
                    </div>
                    <p className="text-foreground/90 leading-relaxed italic">« {t.text} »</p>
                    <div className="mt-6 flex items-center gap-3">
                      <div className="h-11 w-11 rounded-full bg-gradient-sunset text-cream font-display font-semibold flex items-center justify-center">
                        {t.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-display text-base text-primary">{t.name}</p>
                        <p className="text-xs text-muted-foreground">{t.city}</p>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>
      </div>
    </section>
  );
}
