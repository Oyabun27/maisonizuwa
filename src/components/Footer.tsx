import { Link } from "@tanstack/react-router";
import { Facebook, Instagram } from "lucide-react";
import logo from "@/assets/logo.jpg";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-secondary/40">
      <div className="mx-auto max-w-7xl px-6 py-14 grid grid-cols-2 md:grid-cols-4 gap-10">
        <div className="col-span-2 md:col-span-1">
          <img src={logo} alt="Maison Izuwa" className="h-14" />
          <p className="mt-4 text-sm text-muted-foreground max-w-xs">
            La richesse de l'Afrique, sélectionnée avec soin pour votre quotidien.
          </p>
          <div className="mt-5 flex gap-3">
            <a href="#" aria-label="Facebook" className="p-2 rounded-full bg-background hover:bg-accent hover:text-accent-foreground transition-colors"><Facebook className="h-4 w-4" /></a>
            <a href="#" aria-label="Instagram" className="p-2 rounded-full bg-background hover:bg-accent hover:text-accent-foreground transition-colors"><Instagram className="h-4 w-4" /></a>
            <a href="#" aria-label="TikTok" className="p-2 rounded-full bg-background hover:bg-accent hover:text-accent-foreground transition-colors text-xs font-bold flex items-center justify-center w-8 h-8">Tk</a>
          </div>
        </div>
        <FooterCol title="Nous connaître" links={[["Notre histoire", "/histoire"], ["Contact", "/contact"]]} />
        <FooterCol title="Catégories" links={[["Espace santé", "/sante"], ["Coffrets", "/coffrets"], ["Accessoires", "/accessoires"]]} />
        <FooterCol title="Informations" links={[["Mentions légales", "#"], ["FAQ", "#"], ["Confidentialité", "#"], ["CGU", "#"]]} />
      </div>
      <div className="border-t border-border py-5 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Maison Izuwa. Tous droits réservés.
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <h4 className="font-display text-base font-semibold text-primary mb-4">{title}</h4>
      <ul className="space-y-2 text-sm">
        {links.map(([label, to]) => (
          <li key={label}>
            <Link to={to} className="text-muted-foreground hover:text-accent transition-colors">{label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
