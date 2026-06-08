import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/Hero";
import { ProductGrid } from "@/components/ProductGrid";
import { Categories } from "@/components/Categories";
import { Newsletter } from "@/components/Newsletter";
import { Features } from "@/components/Features";
import { Testimonials } from "@/components/Testimonials";
import { products } from "@/lib/products";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const favorites = products.slice(0, 4);
  const news = products.filter((p) => p.isNew);
  return (
    <>
      <Hero />
      <div id="produits">
        <ProductGrid title="Nos favoris" eyebrow="Sélection" products={favorites} />
      </div>
      <Categories />
      <ProductGrid title="Nouveautés" eyebrow="Vient d'arriver" products={news} />
      <Features />
      <Testimonials />
      <Newsletter />
    </>
  );
}
