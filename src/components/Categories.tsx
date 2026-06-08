import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import sante from "@/assets/cat-sante.jpg";
import coffret from "@/assets/cat-coffret.jpg";
import { Link } from "@tanstack/react-router";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

const cats = [
  { title: "Espace Santé", desc: "Superaliments, plantes, soins naturels", img: sante, to: "/sante" },
  { title: "Nos Coffrets", desc: "Sélections raffinées à offrir ou s'offrir", img: coffret, to: "/coffrets" },
] as const;

export function Categories() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".cat-img").forEach((img) => {
        gsap.to(img, {
          yPercent: -10,
          ease: "none",
          scrollTrigger: { trigger: img, start: "top bottom", end: "bottom top", scrub: true },
        });
      });
      gsap.from(".cat-card", {
        opacity: 0,
        y: 50,
        duration: 0.9,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 75%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="mx-auto max-w-7xl px-6 py-20">
      <p className="text-xs uppercase tracking-[0.2em] text-accent font-semibold mb-2">Univers</p>
      <h2 className="font-display text-3xl md:text-5xl font-semibold text-primary mb-10">Explorez nos catégories</h2>

      <div className="grid md:grid-cols-2 gap-5">
        {cats.map((c) => (
          <Link
            key={c.title}
            to={c.to}
            className="cat-card group relative h-[420px] md:h-[520px] rounded-2xl overflow-hidden shadow-soft"
          >
            <div className="absolute inset-0 overflow-hidden">
              <img src={c.img} alt={c.title} loading="lazy" className="cat-img h-[120%] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-earth/90 via-earth/40 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-8 text-cream">
              <h3 className="font-display text-3xl md:text-4xl font-semibold">{c.title}</h3>
              <p className="mt-2 text-cream/80">{c.desc}</p>
              <span className="mt-4 inline-flex items-center gap-2 text-gold font-medium group-hover:gap-4 transition-all">
                Explorer <span>→</span>
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
