import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: "Contact — Maison Izuwa" }] }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);
  return (
    <div className="mx-auto max-w-2xl px-6 py-24">
      <p className="text-xs uppercase tracking-[0.2em] text-accent font-semibold mb-2">Écrivez-nous</p>
      <h1 className="font-display text-4xl md:text-6xl font-semibold text-primary">Contact</h1>
      <p className="mt-4 text-muted-foreground">Une question, une commande spéciale ? Notre équipe vous répond avec plaisir.</p>
      <form className="mt-10 space-y-4" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
        <input required placeholder="Nom" className="w-full px-5 py-3.5 rounded-lg bg-card border border-border outline-none focus:ring-2 focus:ring-accent" />
        <input required type="email" placeholder="Email" className="w-full px-5 py-3.5 rounded-lg bg-card border border-border outline-none focus:ring-2 focus:ring-accent" />
        <textarea required rows={5} placeholder="Votre message" className="w-full px-5 py-3.5 rounded-lg bg-card border border-border outline-none focus:ring-2 focus:ring-accent" />
        <button className="px-7 py-3.5 rounded-full bg-accent text-accent-foreground font-medium hover:bg-accent/90 transition-colors">
          {sent ? "Message envoyé ✓" : "Envoyer"}
        </button>
      </form>
    </div>
  );
}
