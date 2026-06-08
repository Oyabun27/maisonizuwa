import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ShoppingCart, Heart } from "lucide-react";
import type { Product } from "@/lib/products";
import { useCart } from "@/lib/cart";
import { useWishlist } from "@/lib/wishlist";
import { ProductDialog } from "@/components/ProductDialog";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

export function ProductGrid({
  products,
  title,
  eyebrow,
}: {
  products: Product[];
  title?: string;
  eyebrow?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { add } = useCart();
  const { has, toggle } = useWishlist();
  const [active, setActive] = useState<Product | null>(null);

  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".pg-card",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger: ref.current, start: "top 85%" },
        }
      );
    }, ref);
    return () => ctx.revert();
  }, [products]);

  return (
    <section ref={ref} className="mx-auto max-w-7xl px-6 py-16 md:py-20">
      {title && (
        <div className="mb-10 flex items-end justify-between flex-wrap gap-3">
          <div>
            {eyebrow && (
              <p className="text-xs uppercase tracking-[0.2em] text-accent font-semibold mb-2">
                {eyebrow}
              </p>
            )}
            <h2 className="font-display text-3xl md:text-5xl font-semibold text-primary">
              {title}
            </h2>
          </div>
          <div className="h-px flex-1 bg-border ml-6 hidden md:block" />
        </div>
      )}

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {products.map((p) => (
          <article
            key={p.id}
            className="pg-card group relative bg-card rounded-xl overflow-hidden shadow-soft hover:shadow-warm transition-shadow cursor-pointer"
            onClick={() => setActive(p)}
          >
            <div className="relative aspect-square overflow-hidden bg-muted">
              <img
                src={p.image}
                alt={p.name}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              {p.isNew && (
                <span className="absolute top-3 left-3 bg-accent text-accent-foreground text-[10px] uppercase tracking-wider font-bold px-2 py-1 rounded-full">
                  Nouveau
                </span>
              )}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggle(p.id);
                }}
                aria-label="Ajouter aux favoris"
                className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur transition-colors ${
                  has(p.id)
                    ? "bg-accent text-accent-foreground"
                    : "bg-background/80 text-foreground hover:text-accent"
                }`}
              >
                <Heart className={`h-4 w-4 ${has(p.id) ? "fill-current" : ""}`} />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  add(p);
                }}
                className="absolute inset-x-3 bottom-3 translate-y-12 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300 bg-primary text-primary-foreground py-2.5 rounded-lg flex items-center justify-center gap-2 text-sm font-medium hover:bg-accent"
              >
                <ShoppingCart className="h-4 w-4" /> Ajouter au panier
              </button>
            </div>
            <div className="p-4">
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                {p.category}
              </p>
              <h3 className="font-display text-base md:text-lg mt-1 text-primary line-clamp-1">
                {p.name}
              </h3>
              <p className="mt-1 text-accent font-semibold">{p.price.toFixed(2)} €</p>
            </div>
          </article>
        ))}
      </div>

      <ProductDialog product={active} onClose={() => setActive(null)} />
    </section>
  );
}
