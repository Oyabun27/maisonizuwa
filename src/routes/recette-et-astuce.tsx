import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/recette-et-astuce")({
  head: () => ({ meta: [{ title: "Recette et Astuce — Maison Izuwa" }] }),
  component: () => (
    <div className="px-6 py-20">
      <div className="mx-auto max-w-4xl text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-accent font-semibold">Recette & Astuce</p>
        <h1 className="font-display text-4xl md:text-5xl font-semibold text-primary mt-4">
          Recettes simples et astuces naturelles
        </h1>
        <p className="mt-4 text-muted-foreground">
          Découvrez des idées de préparations et conseils d'utilisation pour sublimer vos super aliments Maison Izuwa.
        </p>
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <article className="rounded-3xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold">Smoothie baobab énergie</h2>
          <p className="mt-3 text-muted-foreground">
            Mélangez baobab, lait végétal, banane et une pincée de cannelle pour un petit-déjeuner revitalisant.
          </p>
        </article>
        <article className="rounded-3xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold">Masque douceur au karité</h2>
          <p className="mt-3 text-muted-foreground">
            Associez beurre de karité et huile végétale pour un soin apaisant visage et cheveux.
          </p>
        </article>
      </div>
    </div>
  ),
});
