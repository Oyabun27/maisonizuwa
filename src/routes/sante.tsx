import { createFileRoute } from "@tanstack/react-router";
import { ProductGrid } from "@/components/ProductGrid";
import { products } from "@/lib/products";

export const Route = createFileRoute("/sante")({
  head: () => ({ meta: [{ title: "Espace santé — Maison Izuwa" }, { name: "description", content: "Superaliments, plantes et soins naturels d'Afrique." }] }),
  component: () => (
    <div className="pt-10">
      <ProductGrid title="Espace santé" eyebrow="Bien-être naturel" products={products.filter(p => p.category === "Santé & Beauté")} />
    </div>
  ),
});
