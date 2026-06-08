import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import heroImg from "@/assets/hero.jpg";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".hero-eyebrow", { opacity: 0, y: 20, duration: 0.6 })
        .from(".hero-title", { opacity: 0, y: 40, duration: 0.9 }, "-=0.3")
        .from(".hero-sub", { opacity: 0, y: 20, duration: 0.7 }, "-=0.5")
        .from(".hero-cta", { opacity: 0, y: 20, duration: 0.6 }, "-=0.4");

      gsap.to(".hero-img", {
        yPercent: 12,
        ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="relative h-[92vh] min-h-[600px] overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Produits africains premium"
          className="hero-img h-[115%] w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-earth/85 via-earth/40 to-earth/20" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 h-full flex flex-col justify-end pb-20 md:pb-28">
        <p className="hero-eyebrow text-cream/90 uppercase tracking-[0.3em] text-xs md:text-sm font-medium">
          Maison Izuwa — L'Afrique authentique
        </p>
        <h1 className="hero-title font-display text-cream text-5xl md:text-7xl lg:text-8xl font-semibold mt-4 max-w-4xl text-balance leading-[1.05]">
          La chaleur d'un continent, dans chaque produit.
        </h1>
        <p className="hero-sub mt-5 max-w-xl text-cream/85 text-lg">
          Des trésors naturels d'Afrique, sélectionnés à la source. Karité brut, baobab, hibiscus, savon noir et coffrets d'exception.
        </p>
        <div className="hero-cta mt-8 flex flex-wrap gap-4">
          <a
            href="#produits"
            className="group relative inline-flex items-center gap-3 bg-cream text-earth px-8 py-4 rounded-full font-medium hover:bg-gold transition-all duration-300 shadow-warm"
          >
            Découvrir les produits
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </a>
          <a
            href="#histoire"
            className="inline-flex items-center gap-3 border border-cream/40 text-cream px-8 py-4 rounded-full font-medium hover:bg-cream/10 transition-colors"
          >
            Notre histoire
          </a>
        </div>
      </div>

      {/* scroll progress hint */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-cream/70 text-xs">
        <span className="uppercase tracking-widest">Défiler</span>
        <div className="w-px h-10 bg-cream/40 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1/2 bg-gold animate-[slideDown_2s_ease-in-out_infinite]" />
        </div>
      </div>
      <style>{`@keyframes slideDown { 0% { transform: translateY(-100%); } 100% { transform: translateY(200%); } }`}</style>
    </section>
  );
}
