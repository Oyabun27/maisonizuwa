import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

export function Newsletter() {
  const ref = useRef<HTMLElement>(null);
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".nl-anim", {
        opacity: 0,
        y: 30,
        duration: 0.9,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 80%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="relative overflow-hidden bg-gradient-sunset text-cream py-20 md:py-28 mt-10">
      <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 20% 30%, oklch(0.95 0.13 85 / 0.6), transparent 60%)" }} />
      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <p className="nl-anim text-xs uppercase tracking-[0.3em] font-semibold text-gold">Newsletter</p>
        <h2 className="nl-anim font-display text-4xl md:text-6xl font-semibold mt-3 text-balance">
          Recevez nos offres et nouveautés
        </h2>
        <p className="nl-anim mt-4 text-cream/90 max-w-xl mx-auto">
          Inscrivez-vous pour découvrir nos nouvelles arrivées, conseils et offres exclusives.
        </p>
        <form
          className="nl-anim mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          onSubmit={(e) => { e.preventDefault(); setDone(true); }}
        >
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="votre@email.com"
            className="flex-1 px-5 py-3.5 rounded-full bg-cream/95 text-earth placeholder:text-earth/50 outline-none focus:ring-2 focus:ring-gold"
          />
          <button className="px-7 py-3.5 rounded-full bg-earth text-cream font-medium hover:bg-earth/90 transition-colors">
            {done ? "Merci ✓" : "S'inscrire"}
          </button>
        </form>
      </div>
    </section>
  );
}
