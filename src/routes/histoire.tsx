import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/histoire")({
  head: () => ({ meta: [{ title: "Notre histoire — Maison Izuwa" }, { name: "description", content: "L'histoire de Maison Izuwa, héritage et savoir-faire africain." }] }),
  component: () => (
    <div className="mx-auto max-w-3xl px-6 py-24">
      <p className="text-xs uppercase tracking-[0.2em] text-accent font-semibold mb-2">Maison Izuwa</p>
      <h1 className="font-display text-4xl md:text-6xl font-semibold text-primary">Notre histoire</h1>
      <div className="mt-8 space-y-6 text-lg text-foreground/80 leading-relaxed">
        <p>« Izuwa » signifie soleil. C'est cette chaleur, cette lumière, que nous voulions partager.</p>
        <p>Maison Izuwa est née d'une envie simple : faire connaître la richesse des matières premières africaines en respectant ceux qui les cultivent et les transforment. Du karité du Burkina aux fleurs d'hibiscus du Sénégal, chaque produit est sélectionné à la source, auprès de coopératives engagées.</p>
        <p>Nous croyons en une beauté authentique, sans artifice — celle d'un baobab millénaire, d'un savon noir patiemment baratté, d'un tissu wax tissé à la main.</p>
      </div>
    </div>
  ),
});
