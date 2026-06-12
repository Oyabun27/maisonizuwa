import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/cgu")({
  head: () => ({
    meta: [
      { title: "CGU — Maison Izuwa" },
      { name: "description", content: "Conditions générales d'utilisation de Maison Izuwa pour les clients au Canada." },
    ],
  }),
  component: () => (
    <div className="mx-auto max-w-4xl px-6 py-24">
      <p className="text-xs uppercase tracking-[0.2em] text-accent font-semibold mb-2">Conditions Générales d’Utilisation</p>
      <h1 className="font-display text-4xl md:text-6xl font-semibold text-primary">CGU</h1>
      <div className="mt-10 space-y-10 text-foreground/80 leading-relaxed">
        <section className="space-y-4">
          <h2 className="font-display text-2xl font-semibold text-primary">1. Acceptation</h2>
          <p>
            En utilisant le site Maison Izuwa, vous acceptez ces conditions générales d’utilisation. Ces conditions sont régies par les lois applicables de la province du Québec et du Canada.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-display text-2xl font-semibold text-primary">2. Services</h2>
          <p>
            Maison Izuwa offre des produits naturels et des superaliments en ligne. Nous nous réservons le droit de modifier, suspendre ou interrompre l’accès au service sans préavis.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-display text-2xl font-semibold text-primary">3. Commandes et paiements</h2>
          <p>
            Les commandes sont soumises à disponibilité. Les prix sont affichés en dollars canadiens et le paiement est exigible au moment de la commande. Nous utilisons des moyens de paiement sécurisés pour protéger vos informations.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-display text-2xl font-semibold text-primary">4. Livraison</h2>
          <p>
            Les délais de livraison varient selon la destination et sont indiqués au moment de la commande. Maison Izuwa n’est pas responsable des retards causés par les transporteurs ou les douanes.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-display text-2xl font-semibold text-primary">5. Retours</h2>
          <p>
            Les retours sont acceptés selon les conditions précisées dans notre politique de retour. Les produits doivent généralement être retournés non ouverts et en bon état.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-display text-2xl font-semibold text-primary">6. Propriété intellectuelle</h2>
          <p>
            Tout le contenu du site, y compris les textes, images et logos, est la propriété de Maison Izuwa ou de ses partenaires. Il est interdit de reproduire ce contenu sans autorisation.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-display text-2xl font-semibold text-primary">7. Responsabilité</h2>
          <p>
            Maison Izuwa s’efforce de fournir des informations exactes, mais n’est pas responsable des erreurs ou omissions. Notre responsabilité est limitée au montant de la commande.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-display text-2xl font-semibold text-primary">8. Droit applicable</h2>
          <p>
            Ces conditions sont régies par les lois du Canada et de la province du Québec. Tout litige relatif à ces conditions sera soumis aux tribunaux compétents de cette juridiction.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-display text-2xl font-semibold text-primary">9. Modifications</h2>
          <p>
            Nous pouvons mettre à jour ces conditions à tout moment. Les modifications prennent effet dès leur publication sur le site.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-display text-2xl font-semibold text-primary">10. Contact</h2>
          <p>
            Pour toute question relative aux présentes conditions, veuillez nous contacter via la page de contact du site.
          </p>
        </section>
      </div>
    </div>
  ),
});
