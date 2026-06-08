import { createFileRoute } from "@tanstack/react-router";
import coffret from "@/assets/cat-coffret.jpg";

export const Route = createFileRoute("/coffrets")({
  head: () => ({ meta: [{ title: "Nos coffrets — Maison Izuwa" }, { name: "description", content: "Sélections raffinées de coffrets cadeaux Maison Izuwa." }] }),
  component: () => (
    <div className="mx-auto max-w-7xl px-6 py-20">
      <p className="text-xs uppercase tracking-[0.2em] text-accent font-semibold mb-2">Cadeaux d'exception</p>
      <h1 className="font-display text-4xl md:text-6xl font-semibold text-primary">Nos coffrets</h1>
      <p className="mt-4 max-w-2xl text-muted-foreground">Des compositions soignées pour offrir, ou s'offrir, le meilleur de l'Afrique.</p>
      <img src={coffret} alt="Coffret Maison Izuwa" className="mt-10 rounded-2xl w-full max-h-[60vh] object-cover shadow-warm" />
      <p className="mt-12 text-center text-muted-foreground">Coffrets bientôt disponibles à la commande.</p>
    </div>
  ),
});
