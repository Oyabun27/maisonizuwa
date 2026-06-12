import { Link } from "@tanstack/react-router";
import { Facebook, Instagram } from "lucide-react";
import logo from "@/assets/logo.jpg";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-primary/10">
      <div className="mx-auto max-w-full px-[10px] py-20 mx-20 grid grid-cols-2 md:grid-cols-4 gap-16 justify-items-center">
        <div className="col-span-2 md:col-span-1 text-center md:text-left">
          <img src={logo} alt="Maison Izuwa" className="h-24 mx-auto md:mx-0" />
          <p className="mt-4 text-base text-muted-foreground max-w-xs">
            La richesse de l'Afrique, sélectionnée avec soin pour votre quotidien.
          </p>
          <div className="mt-6 flex gap-3 justify-center md:justify-start">
            <a href="#" aria-label="Facebook" className="p-2 rounded-full bg-background hover:bg-accent hover:text-accent-foreground transition-colors"><Facebook className="h-5 w-5" /></a>
            <a href="#" aria-label="Instagram" className="p-2 rounded-full bg-background hover:bg-accent hover:text-accent-foreground transition-colors"><Instagram className="h-5 w-5" /></a>
            <a href="#" aria-label="TikTok" className="p-2 rounded-full bg-background hover:bg-accent hover:text-accent-foreground transition-colors text-xs font-bold flex items-center justify-center w-9 h-9">Tk</a>
          </div>
        </div>
        <FooterCol title="Nous connaître" links={[["Notre histoire", "/histoire"], ["Contact", "/contact"]]} />
        <FooterCol title="Catégories" links={[["Superaliments", "/produits"], ["Routine féminine", "/routine-feminine"], ["Nos Coffrets", "/coffrets"], ["Accessoires", "/accessoires"]]} />
        <FooterCol title="Informations" links={[["Mentions légales", "#"], ["FAQ", "/faqs"], ["Confidentialité", "/confidentialite"], ["CGU", "/cgu"]]} />
      </div>
      <div className="border-t border-border py-6 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Maison Izuwa. Tous droits réservés.
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div className="text-center">
      <h4 className="font-display text-lg font-semibold text-primary mb-5">{title}</h4>
      <ul className="space-y-3 text-base">
        {links.map(([label, to]) => (
          <li key={label}>
            <Link to={to} className="text-muted-foreground hover:text-accent transition-colors">{label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
