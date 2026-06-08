import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Truck, Clock, BadgeDollarSign, Gift } from "lucide-react";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

const features = [
  { icon: Truck, title: "Livraison GRATUITE", desc: "à partir de 150 CAD $ d'achat" },
  { icon: Clock, title: "Support 5/7", desc: "Lun-Ven 9h-18h" },
  { icon: BadgeDollarSign, title: "Remboursement", desc: "sous 30 jours (conditions)" },
  { icon: Gift, title: "Carte cadeau", desc: "Pour toutes les occasions" },
];

export function Features() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".ft-item",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: ref.current, start: "top 90%" },
        }
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="mx-auto max-w-7xl px-6 py-16 md:py-20">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-8">
        {features.map((f) => (
          <div
            key={f.title}
            className="ft-item group flex sm:flex-col items-center sm:text-center gap-4 sm:gap-3 bg-card border border-border rounded-2xl p-5 sm:p-7 shadow-soft hover:shadow-warm transition-all hover:-translate-y-1"
          >
            <div className="shrink-0 inline-flex h-14 w-14 items-center justify-center rounded-full bg-gradient-sunset text-cream group-hover:scale-110 transition-transform">
              <f.icon className="h-6 w-6" />
            </div>
            <div className="min-w-0">
              <h3 className="font-display text-lg font-semibold text-accent leading-tight">
                {f.title}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">{f.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
