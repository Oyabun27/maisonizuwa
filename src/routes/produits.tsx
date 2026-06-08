import { createFileRoute } from "@tanstack/react-router";
import { ProductGrid } from "@/components/ProductGrid";
import { products } from "@/lib/products";

export const Route = createFileRoute("/produits")({
  head: () => ({ meta: [{ title: "Nos produits — Maison Izuwa" }, { name: "description", content: "Découvrez la collection complète de Maison Izuwa." }] }),
  component: () => (
    <div className="pt-10">
      <ProductGrid title="Tous nos produits" eyebrow="Boutique" products={products} />
    </div>
  ),
});
