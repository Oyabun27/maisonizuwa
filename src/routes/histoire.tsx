import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/histoire")({
  head: () => ({
    meta: [
      { title: "Notre histoire — Maison Izuwa" },
      {
        name: "description",
        content:
          "Maison Izuwa raconte une histoire de mémoire, de saveurs tropicales et d'engagement responsable.",
      },
    ],
  }),
  component: () => (
    <div className="mx-auto max-w-7xl px-6 py-24">
      <section className="mx-auto max-w-4xl text-center">
        <p className="text-xs uppercase tracking-[0.2em] text-accent font-semibold mb-3">
          Maison Izuwa
        </p>
        <h1 className="font-display text-4xl md:text-6xl font-semibold text-primary">
          L’histoire d’un goût entre mémoire, bois et soleil.
        </h1>
        <p className="mt-6 text-lg text-foreground/80 leading-relaxed">
          Maison Izuwa est née d’un désir de partager les saveurs de l’enfance et les rituels tropicaux qui relient les générations. Notre mission est de faire rayonner des ingrédients authentiques, rigoureusement sélectionnés, dans des préparations naturelles et responsables.
        </p>
      </section>

      <section className="mt-20 grid gap-6 md:grid-cols-3">
        <article className="rounded-3xl border border-border bg-card p-8 text-center shadow-warm">
          <p className="text-sm uppercase tracking-[0.2em] text-accent font-semibold mb-4">
            Nature
          </p>
          <h2 className="font-display text-2xl font-semibold text-primary mb-3">
            Source vivante
          </h2>
          <p className="text-foreground/80 leading-relaxed">
            La nature est la source essentielle de nos produits. Baobab, moringa, hibiscus et miel brut sont choisis pour leur pureté, leur richesse et leur origine respectueuse.
          </p>
        </article>

        <article className="rounded-3xl border border-border bg-card p-8 text-center shadow-warm">
          <p className="text-sm uppercase tracking-[0.2em] text-accent font-semibold mb-4">
            Transformation
          </p>
          <h2 className="font-display text-2xl font-semibold text-primary mb-3">
            Geste précieux
          </h2>
          <p className="text-foreground/80 leading-relaxed">
            Chaque geste respecte la tradition et préserve les bienfaits naturels. Nos procédés doux révèlent l’essence des superaliments sans les dénaturer.
          </p>
        </article>

        <article className="rounded-3xl border border-border bg-card p-8 text-center shadow-warm">
          <p className="text-sm uppercase tracking-[0.2em] text-accent font-semibold mb-4">
            Bien-être
          </p>
          <h2 className="font-display text-2xl font-semibold text-primary mb-3">
            Une signature apaisante
          </h2>
          <p className="text-foreground/80 leading-relaxed">
            Nos produits sont pensés pour contribuer à une alimentation plus consciente, une beauté plus douce et un quotidien plus équilibré.
          </p>
        </article>
      </section>

      <section className="mt-24 grid gap-10 lg:grid-cols-[1.2fr_0.8fr] items-start">
        <div className="space-y-8">
          <div className="rounded-3xl border border-border bg-card p-10 shadow-warm">
            <p className="text-xs uppercase tracking-[0.2em] text-accent font-semibold mb-3">
              Engagement
            </p>
            <h2 className="font-display text-3xl font-semibold text-primary mb-4">
              Une démarche claire et respectueuse
            </h2>
            <p className="text-foreground/80 leading-relaxed">
              Chez Maison Izuwa, un produit de qualité doit être juste, transparent et respectueux des humains comme de la nature. Nous privilégions des filières responsables, des matières premières brutes et des partenariats durables.
            </p>
            <p className="text-foreground/80 leading-relaxed">
              Notre marque est un pont entre les savoirs anciens et les consommateurs modernes, pour offrir des aliments d’exception, riches en nutriments et porteurs d’histoires.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="rounded-3xl border border-border bg-card p-6 shadow-warm">
              <h3 className="font-display text-xl font-semibold text-primary mb-3">Authenticité</h3>
              <p className="text-foreground/80 leading-relaxed">
                Chacun de nos produits raconte une origine et respecte la force du vivant, du champ jusqu’à votre préparation.
              </p>
            </div>
            <div className="rounded-3xl border border-border bg-card p-6 shadow-warm">
              <h3 className="font-display text-xl font-semibold text-primary mb-3">Transparence</h3>
              <p className="text-foreground/80 leading-relaxed">
                Des descriptions fidèles, des ingrédients simples et une traçabilité claire pour vous accompagner en confiance.
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-border bg-card p-10 shadow-warm">
          <p className="text-xs uppercase tracking-[0.2em] text-accent font-semibold mb-3">
            Notre promesse
          </p>
          <h2 className="font-display text-3xl font-semibold text-primary mb-4">
            L’héritage d’une mémoire gourmande
          </h2>
          <p className="text-foreground/80 leading-relaxed">
            Maison Izuwa puise son inspiration dans les saveurs de l’enfance et les rituels tropicaux. Nous partageons un patrimoine sensoriel chaleureux, où chaque produit invite au voyage et à l’attention à soi.
          </p>
          <p className="text-foreground/80 leading-relaxed">
            Une entreprise fièrement canadienne, engagée à transmettre des produits rares et respectueux des terres et des hommes.
          </p>
        </div>
      </section>

      <section className="mt-24 rounded-3xl border border-border bg-card p-10 shadow-warm">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-accent font-semibold mb-3">
              Des produits authentiques
            </p>
            <h2 className="font-display text-3xl font-semibold text-primary mb-4">
              Plus qu’une marque, un héritage sensoriel
            </h2>
            <p className="text-foreground/80 leading-relaxed">
              Maison Izuwa valorise des ingrédients tropicaux d’exception : miel brut, baobab, moringa, hibiscus et bien d’autres. Chaque référence est choisie pour sa qualité, sa naturalité et son respect des savoir-faire locaux.
            </p>
            <p className="text-foreground/80 leading-relaxed">
              Nos partenariats sont pensés pour préserver les écosystèmes et soutenir les communautés qui cultivent ces trésors naturels.
            </p>
          </div>
          <div className="grid gap-4">
            <div className="rounded-3xl border border-border bg-background p-6">
              <h3 className="font-display text-xl font-semibold text-primary mb-2">Baobab</h3>
              <p className="text-foreground/80 leading-relaxed">
                Un fruit ancien, source d’énergie et de minéraux, au goût naturellement doux et acidulé.
              </p>
            </div>
            <div className="rounded-3xl border border-border bg-background p-6">
              <h3 className="font-display text-xl font-semibold text-primary mb-2">Moringa</h3>
              <p className="text-foreground/80 leading-relaxed">
                Une plante aux vertus nutritives exceptionnelles, cultivée dans le respect de la terre.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-24 rounded-3xl border border-border bg-card p-10 shadow-warm">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] items-center">
          <div className="space-y-6">
            <p className="text-xs uppercase tracking-[0.2em] text-accent font-semibold mb-3">
              Un mot de la fondatrice
            </p>
            <h2 className="font-display text-3xl font-semibold text-primary">
              Tatiana Takpara
            </h2>
            <p className="text-accent font-semibold">Fondatrice</p>
            <p className="text-foreground/80 leading-relaxed">
              « Maison Izuwa est un pont entre les traditions d’Afrique et le quotidien des personnes en quête de qualité naturelle. Mon engagement est de partager des produits qui nourrissent le corps, célèbrent la mémoire et respectent la nature. »
            </p>
          </div>
          <div className="overflow-hidden rounded-3xl border border-border bg-muted">
            <div className="h-full w-full bg-[radial-gradient(circle_at_top_left,_rgba(168,85,247,0.15),_transparent_40%),radial-gradient(circle_at_bottom_right,_rgba(16,185,129,0.15),_transparent_35%)] p-6">
              <div className="flex h-full w-full items-center justify-center rounded-3xl bg-[linear-gradient(180deg,rgba(255,255,255,0.65),rgba(255,255,255,0.2))] backdrop-blur-sm">
                <div className="h-72 w-full rounded-3xl bg-slate-200" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  ),
});
