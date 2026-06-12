import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/faqs")({
  head: () => ({
    meta: [
      { title: "FAQ — Maison Izuwa" },
      { name: "description", content: "Questions fréquentes sur Maison Izuwa, nos produits, livraisons et paiements." },
    ],
  }),
  component: () => (
    <div className="mx-auto max-w-4xl px-6 py-24">
      <p className="text-xs uppercase tracking-[0.2em] text-accent font-semibold mb-2">Questions fréquentes</p>
      <h1 className="font-display text-4xl md:text-6xl font-semibold text-primary">FAQ</h1>
      <p className="mt-4 text-foreground/80 leading-relaxed">
        Retrouvez les réponses aux questions les plus courantes sur nos produits, notre livraison et notre service.
      </p>

      <div className="mt-12 space-y-5">
        <details className="rounded-3xl border border-border bg-card p-6" open>
          <summary className="cursor-pointer text-lg font-semibold text-primary">Qu’est-ce que Maison Izuwa ?</summary>
          <p className="mt-4 text-foreground/80 leading-relaxed">
            Maison Izuwa est une marque éco-responsable qui propose des produits naturels et artisanaux soigneusement sélectionnés : super-aliments africains (baobab, moringa), miel naturel et ustensiles en bois. Nos produits allient tradition, bien-être et qualité.
          </p>
        </details>

        <details className="rounded-3xl border border-border bg-card p-6">
          <summary className="cursor-pointer text-lg font-semibold text-primary">D’où proviennent vos produits ?</summary>
          <p className="mt-4 text-foreground/80 leading-relaxed">
            Nos produits sont majoritairement issus de filières artisanales africaines, puis conditionnés et distribués depuis le Canada, dans le respect des normes de qualité et d’hygiène.
          </p>
        </details>

        <details className="rounded-3xl border border-border bg-card p-6">
          <summary className="cursor-pointer text-lg font-semibold text-primary">Vos produits sont-ils naturels ?</summary>
          <p className="mt-4 text-foreground/80 leading-relaxed">
            Oui. Tous nos produits sont 100 % naturels, sans additifs, sans conservateurs ni produits chimiques.
          </p>
        </details>

        <details className="rounded-3xl border border-border bg-card p-6">
          <summary className="cursor-pointer text-lg font-semibold text-primary">Le baobab et le moringa sont-ils biologiques ?</summary>
          <p className="mt-4 text-foreground/80 leading-relaxed">
            Nous travaillons avec des producteurs respectant des méthodes traditionnelles et durables. Lorsque la certification biologique est disponible, elle est clairement indiquée sur la fiche produit.
          </p>
        </details>

        <details className="rounded-3xl border border-border bg-card p-6">
          <summary className="cursor-pointer text-lg font-semibold text-primary">Comment consommer le baobab ou le moringa ?</summary>
          <p className="mt-4 text-foreground/80 leading-relaxed">
            Ils peuvent être consommés en poudre, mélangés à de l’eau, des jus, des smoothies, des yaourts ou intégrés à vos recettes quotidiennes. Les conseils d’utilisation sont indiqués sur chaque fiche produit.
          </p>
        </details>

        <details className="rounded-3xl border border-border bg-card p-6">
          <summary className="cursor-pointer text-lg font-semibold text-primary">Dans quels pays livrez-vous ?</summary>
          <p className="mt-4 text-foreground/80 leading-relaxed">
            Nous livrons actuellement au Canada et dans certains pays à l’international. Les zones de livraison disponibles sont indiquées lors du passage en caisse.
          </p>
        </details>

        <details className="rounded-3xl border border-border bg-card p-6">
          <summary className="cursor-pointer text-lg font-semibold text-primary">Quels sont les délais de livraison ?</summary>
          <p className="mt-4 text-foreground/80 leading-relaxed">
            Les commandes sont généralement expédiées sous 24 à 72 heures. Les délais de livraison varient selon la destination.
          </p>
        </details>

        <details className="rounded-3xl border border-border bg-card p-6">
          <summary className="cursor-pointer text-lg font-semibold text-primary">Maison Izuwa est-elle engagée écologiquement ?</summary>
          <p className="mt-4 text-foreground/80 leading-relaxed">
            Oui. Nous privilégions des circuits courts, des emballages responsables et une production respectueuse de l’environnement et des communautés locales.
          </p>
        </details>

        <details className="rounded-3xl border border-border bg-card p-6">
          <summary className="cursor-pointer text-lg font-semibold text-primary">Votre miel est-il pur ?</summary>
          <p className="mt-4 text-foreground/80 leading-relaxed">
            Oui. Notre miel est non transformé, non chauffé et non mélangé, afin de préserver toutes ses propriétés naturelles.
          </p>
        </details>

        <details className="rounded-3xl border border-border bg-card p-6">
          <summary className="cursor-pointer text-lg font-semibold text-primary">Les produits conviennent-ils à tous ?</summary>
          <p className="mt-4 text-foreground/80 leading-relaxed">
            Nos produits sont naturels, mais en cas de grossesse, d’allaitement ou de condition médicale spécifique, nous recommandons de demander l’avis d’un professionnel de santé.
          </p>
        </details>

        <details className="rounded-3xl border border-border bg-card p-6">
          <summary className="cursor-pointer text-lg font-semibold text-primary">Vos produits sont-ils sans risque pour les personnes qui ont des allergies ?</summary>
          <p className="mt-4 text-foreground/80 leading-relaxed">
            En général la poudre de baobab, le moringa, l’hibiscus ne contiennent pas d’allergènes alimentaires majeurs. Tout autre produit sur notre site qui contient des allergènes, l’information sera clairement mentionnée sur la fiche produit et l’emballage.
          </p>
        </details>

        <details className="rounded-3xl border border-border bg-card p-6">
          <summary className="cursor-pointer text-lg font-semibold text-primary">Puis-je retourner un produit ?</summary>
          <p className="mt-4 text-foreground/80 leading-relaxed">
            Oui, sous certaines conditions. Les produits non ouverts peuvent être retournés dans un délai précisé dans notre politique de retour.
          </p>
        </details>

        <details className="rounded-3xl border border-border bg-card p-6">
          <summary className="cursor-pointer text-lg font-semibold text-primary">Comment contacter Maison Izuwa ?</summary>
          <p className="mt-4 text-foreground/80 leading-relaxed">
            Vous pouvez nous contacter via notre formulaire de contact ou par email. Nous répondons généralement sous 24 à 48 heures.
          </p>
        </details>

        <details className="rounded-3xl border border-border bg-card p-6">
          <summary className="cursor-pointer text-lg font-semibold text-primary">Quels moyens de paiement acceptez-vous ?</summary>
          <p className="mt-4 text-foreground/80 leading-relaxed">
            Nous acceptons les paiements sécurisés par carte bancaire et autres solutions disponibles sur notre site.
          </p>
        </details>

        <details className="rounded-3xl border border-border bg-card p-6">
          <summary className="cursor-pointer text-lg font-semibold text-primary">Les paiements sont-ils sécurisés ?</summary>
          <p className="mt-4 text-foreground/80 leading-relaxed">
            Oui. Toutes les transactions sont protégées par des protocoles de sécurité conformes aux normes en vigueur.
          </p>
        </details>
      </div>
    </div>
  ),
});
