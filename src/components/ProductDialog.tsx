import { Heart, ShoppingCart, X } from "lucide-react";
import type { Product } from "@/lib/products";
import { useCart } from "@/lib/cart";
import { useWishlist } from "@/lib/wishlist";

export function ProductDialog({
  product,
  onClose,
}: {
  product: Product | null;
  onClose: () => void;
}) {
  const { add } = useCart();
  const { has, toggle } = useWishlist();
  const open = !!product;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 ${
        open ? "pointer-events-auto" : "pointer-events-none"
      }`}
    >
      <div
        className={`absolute inset-0 bg-foreground/50 transition-opacity ${
          open ? "opacity-100" : "opacity-0"
        }`}
        onClick={onClose}
      />
      {product && (
        <div
          className={`relative bg-background rounded-2xl shadow-warm max-w-3xl w-full max-h-[90vh] overflow-y-auto transition-all duration-300 ${
            open ? "opacity-100 scale-100" : "opacity-0 scale-95"
          }`}
        >
          <button
            onClick={onClose}
            className="absolute top-3 right-3 z-10 p-2 rounded-full bg-background/90 backdrop-blur hover:bg-muted"
            aria-label="Fermer"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="grid md:grid-cols-2 gap-0">
            <div className="aspect-square md:aspect-auto bg-muted overflow-hidden">
              <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
            </div>
            <div className="p-6 md:p-8 flex flex-col">
              <p className="text-[10px] uppercase tracking-[0.2em] text-accent font-semibold">
                {product.category}
              </p>
              <h2 className="font-display text-2xl md:text-3xl text-primary mt-2">
                {product.name}
              </h2>
              <p className="mt-2 text-2xl font-display text-accent">
                {product.price.toFixed(2)} €
              </p>
              <p className="mt-5 text-muted-foreground leading-relaxed">{product.description}</p>

              <div className="mt-auto pt-6 flex gap-3">
                <button
                  onClick={() => {
                    add(product);
                    onClose();
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground py-3 rounded-full font-medium hover:bg-accent transition-colors"
                >
                  <ShoppingCart className="h-4 w-4" /> Ajouter au panier
                </button>
                <button
                  onClick={() => toggle(product.id)}
                  aria-label="Ajouter aux favoris"
                  className={`p-3 rounded-full border-2 transition-colors ${
                    has(product.id)
                      ? "border-accent bg-accent text-accent-foreground"
                      : "border-border text-foreground hover:border-accent hover:text-accent"
                  }`}
                >
                  <Heart className={`h-5 w-5 ${has(product.id) ? "fill-current" : ""}`} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
