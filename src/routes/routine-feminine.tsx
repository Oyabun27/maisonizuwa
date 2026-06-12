import { createFileRoute } from "@tanstack/react-router";
import { ProductGrid } from "@/components/ProductGrid";
import { products } from "@/lib/products";

export const Route = createFileRoute("/routine-feminine")({
  head: () => ({ meta: [{ title: "Routine féminine — Maison Izuwa" }] }),
  component: () => (
    <div className="pt-10">
      <ProductGrid
        title="Routine féminine"
        eyebrow="Soin et bien-être"
        products={products.filter((p) => p.category === "Routine féminine")}
      />
    </div>
  ),
});
