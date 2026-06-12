import { createFileRoute } from "@tanstack/react-router";
import { ProductGrid } from "@/components/ProductGrid";
import { products } from "@/lib/products";

export const Route = createFileRoute("/bestsellers")({
  head: () => ({ meta: [{ title: "Bestsellers — Maison Izuwa" }] }),
  component: () => (
    <div className="pt-10">
      <ProductGrid
        title="Bestsellers"
        eyebrow="Les plus appréciés"
        products={products.filter(p => p.isNew) || products.slice(0, 6)}
      />
    </div>
  ),
});
