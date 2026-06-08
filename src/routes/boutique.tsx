import { createFileRoute } from "@tanstack/react-router";
import { useMemo } from "react";
import { ProductGrid } from "@/components/ProductGrid";
import { products } from "@/lib/products";

export const Route = createFileRoute("/boutique")({
  head: () => ({
    meta: [
      { title: "Boutique — Maison Izuwa" },
      {
        name: "description",
        content:
          "Toute la boutique Maison Izuwa : produits africains premium rangés par catégories — Santé & Beauté, Épicerie, Accessoires.",
      },
      { property: "og:title", content: "Boutique — Maison Izuwa" },
      {
        property: "og:description",
        content: "Découvrez l'ensemble de nos produits africains authentiques par catégories.",
      },
    ],
  }),
  component: BoutiquePage,
});

function BoutiquePage() {
  const grouped = useMemo(() => {
    const map = new Map<string, typeof products>();
    for (const p of products) {
      const arr = map.get(p.category) ?? [];
      arr.push(p);
      map.set(p.category, arr);
    }
    return Array.from(map.entries());
  }, []);

  return (
    <div>
      <header className="bg-gradient-warm border-b border-border">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-24 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-accent font-semibold">Boutique</p>
          <h1 className="font-display text-4xl md:text-6xl font-semibold text-primary mt-3 text-balance">
            Toute la collection Maison Izuwa
          </h1>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Explorez nos produits authentiques, soigneusement sélectionnés et rangés par catégorie.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {grouped.map(([cat]) => (
              <a
                key={cat}
                href={`#cat-${slug(cat)}`}
                className="px-4 py-2 rounded-full bg-card border border-border text-sm font-medium hover:border-accent hover:text-accent transition-colors"
              >
                {cat}
              </a>
            ))}
          </div>
        </div>
      </header>

      {grouped.map(([cat, list]) => (
        <section key={cat} id={`cat-${slug(cat)}`} className="scroll-mt-24">
          <ProductGrid title={cat} eyebrow="Catégorie" products={list} />
        </section>
      ))}
    </div>
  );
}

function slug(s: string) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
