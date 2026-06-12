import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/confidentialite")({
  head: () => ({
    meta: [
      { title: "Confidentialité — Maison Izuwa" },
      { name: "description", content: "Politique de confidentialité de Maison Izuwa et collecte des données au Canada." },
    ],
  }),
  component: () => (
    <div className="mx-auto max-w-4xl px-6 py-24">
      <p className="text-xs uppercase tracking-[0.2em] text-accent font-semibold mb-2">Politique de Confidentialité</p>
      <h1 className="font-display text-4xl md:text-6xl font-semibold text-primary">Confidentialité</h1>
      <div className="mt-10 space-y-10 text-foreground/80 leading-relaxed">
        <section className="space-y-4">
          <h2 className="font-display text-2xl font-semibold text-primary">1. Introduction</h2>
          <p>
            Maison Izuwa s’engage à protéger les renseignements personnels de ses clients. Cette politique décrit les types de renseignements que nous collectons et la manière dont nous les utilisons.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-display text-2xl font-semibold text-primary">2. Informations collectées</h2>
          <p>
            Nous collectons les informations nécessaires pour traiter vos commandes, gérer votre compte et améliorer notre service. Cela peut inclure votre nom, adresse, courriel, numéro de téléphone et détails de paiement.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-display text-2xl font-semibold text-primary">3. Utilisation des informations</h2>
          <p>
            Vos renseignements sont utilisés pour traiter les commandes, communiquer avec vous, gérer les livraisons et vous informer des offres et nouveautés. Nous pouvons aussi utiliser ces données pour améliorer l’expérience sur notre site.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-display text-2xl font-semibold text-primary">4. Partage des renseignements</h2>
          <p>
            Nous ne vendons pas vos renseignements personnels. Ils peuvent être partagés avec des prestataires tiers uniquement lorsque cela est nécessaire pour exécuter votre commande, comme les transporteurs ou les services de paiement.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-display text-2xl font-semibold text-primary">5. Conservation et sécurité</h2>
          <p>
            Nous conservons vos renseignements aussi longtemps que nécessaire et nous déployons des mesures de sécurité raisonnables pour protéger vos données contre l’accès non autorisé.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-display text-2xl font-semibold text-primary">6. Vos droits</h2>
          <p>
            Vous pouvez demander l’accès, la correction ou la suppression de vos renseignements personnels. Pour exercer ces droits, veuillez nous contacter.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-display text-2xl font-semibold text-primary">7. Conformité</h2>
          <p>
            Nous respectons les lois canadiennes applicables en matière de protection des renseignements personnels, y compris le PIPEDA et les lois provinciales pertinentes.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-display text-2xl font-semibold text-primary">8. Cookies</h2>
          <p>
            Le site utilise des cookies et des technologies similaires pour assurer son fonctionnement, analyser l’usage et améliorer l’expérience utilisateur.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-display text-2xl font-semibold text-primary">9. Modifications</h2>
          <p>
            Cette politique peut être mise à jour à tout moment. Les modifications sont effectives dès leur publication sur le site.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-display text-2xl font-semibold text-primary">10. Contact</h2>
          <p>
            Pour toute question relative à la confidentialité, contactez-nous via notre page de contact ou par email.
          </p>
        </section>
      </div>
    </div>
  ),
});
