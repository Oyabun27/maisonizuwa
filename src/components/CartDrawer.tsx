import { X, Trash2, Plus, Minus } from "lucide-react";
import { useCart } from "@/lib/cart";
import { Button } from "@/components/ui/button";

export function CartDrawer() {
  const { items, open, setOpen, setQty, remove, total } = useCart();
  return (
    <div
      className={`fixed inset-0 z-50 ${open ? "pointer-events-auto" : "pointer-events-none"}`}
    >
      <div
        className={`absolute inset-0 bg-foreground/40 transition-opacity ${open ? "opacity-100" : "opacity-0"}`}
        onClick={() => setOpen(false)}
      />
      <aside
        className={`absolute right-0 top-0 h-full w-full sm:max-w-md bg-background shadow-warm flex flex-col transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex items-center justify-between p-5 border-b border-border">
          <h3 className="font-display text-xl font-semibold">Mon panier</h3>
          <button onClick={() => setOpen(false)} aria-label="Fermer">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {items.length === 0 && (
            <p className="text-muted-foreground text-center mt-12">Votre panier est vide.</p>
          )}
          {items.map((i) => (
            <div key={i.id} className="flex gap-4">
              <img src={i.image} alt={i.name} className="h-20 w-20 rounded-md object-cover" />
              <div className="flex-1">
                <p className="font-medium">{i.name}</p>
                <p className="text-sm text-muted-foreground">{i.price.toFixed(2)} €</p>
                <div className="mt-2 flex items-center gap-2">
                  <button onClick={() => setQty(i.id, i.qty - 1)} className="p-1 border rounded hover:bg-muted"><Minus className="h-3 w-3" /></button>
                  <span className="text-sm w-6 text-center">{i.qty}</span>
                  <button onClick={() => setQty(i.id, i.qty + 1)} className="p-1 border rounded hover:bg-muted"><Plus className="h-3 w-3" /></button>
                  <button onClick={() => remove(i.id)} className="ml-auto p-1 text-muted-foreground hover:text-destructive"><Trash2 className="h-4 w-4" /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="p-5 border-t border-border space-y-3">
          <div className="flex justify-between font-display text-lg">
            <span>Total</span>
            <span>{total.toFixed(2)} €</span>
          </div>
          <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90" disabled={!items.length}>
            Passer la commande
          </Button>
        </div>
      </aside>
    </div>
  );
}
