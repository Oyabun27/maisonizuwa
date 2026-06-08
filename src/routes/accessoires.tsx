import { createFileRoute } from "@tanstack/react-router";
import { ProductGrid } from "@/components/ProductGrid";
import { products } from "@/lib/products";

export const Route = createFileRoute("/accessoires")({
  head: () => ({ meta: [{ title: "Accessoires — Maison Izuwa" }] }),
  component: () => (
    <div className="pt-10">
      <ProductGrid title="Accessoires" eyebrow="Artisanat" products={products.filter(p => p.category === "Accessoires")} />
    </div>
  ),
});
