import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { ShoppingCart, User, Menu, X, LogOut, LogIn, UserPlus, LayoutDashboard } from "lucide-react";
import logo from "@/assets/logo.jpg";
import { useCart } from "@/lib/cart";
import { useAuth } from "@/lib/auth";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const links = [
  { to: "/", label: "Accueil" },
  { to: "/boutique", label: "Boutique" },
  { to: "/produits", label: "Nos produits" },
  { to: "/sante", label: "Espace santé" },
  { to: "/coffrets", label: "Nos coffrets" },
  { to: "/accessoires", label: "Accessoires" },
  { to: "/histoire", label: "Histoire" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const { count, setOpen: setCartOpen } = useCart();
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-background/80 border-b border-border/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 h-16 md:h-20 flex items-center justify-between">
        {/* Mobile: hamburger */}
        <button
          className="md:hidden p-2 -ml-2 text-foreground"
          onClick={() => setOpen(true)}
          aria-label="Ouvrir le menu"
        >
          <Menu className="h-6 w-6" />
        </button>

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 md:flex-none flex-1 justify-center md:justify-start">
          <span className="inline-flex items-center justify-center bg-background/80 p-1 rounded">
            <img src={logo} alt="Maison Izuwa" className="h-10 md:h-12 w-auto block" />
          </span>
          <span className="hidden md:inline font-display text-xl font-semibold text-primary">
            Maison Izuwa
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="text-foreground/80 hover:text-accent transition-colors relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-accent hover:after:w-full after:transition-all"
              activeProps={{ className: "text-accent" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Right icons */}
        <div className="flex items-center gap-1 md:gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                className="p-2 hover:text-accent transition-colors relative"
                aria-label="Compte"
              >
                <User className="h-5 w-5" />
                {user && (
                  <span className="absolute bottom-1 right-1 h-2 w-2 rounded-full bg-accent ring-2 ring-background" />
                )}
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              {user ? (
                <>
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none">Mon compte</p>
                      <p className="text-xs leading-none text-muted-foreground truncate">
                        {user.email}
                      </p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => navigate({ to: "/compte" })}>
                    <LayoutDashboard className="size-4" />
                    Mon espace
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={async () => { await signOut(); navigate({ to: "/" }); }}>
                    <LogOut className="size-4" />
                    Se déconnecter
                  </DropdownMenuItem>
                </>
              ) : (
                <>
                  <DropdownMenuItem onClick={() => navigate({ to: "/auth" })}>
                    <LogIn className="size-4" />
                    Se connecter
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => navigate({ to: "/auth" })}>
                    <UserPlus className="size-4" />
                    Créer un compte
                  </DropdownMenuItem>
                </>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
          <button
            onClick={() => setCartOpen(true)}
            className="p-2 hover:text-accent transition-colors relative"
            aria-label="Panier"
          >
            <ShoppingCart className="h-5 w-5" />
            {count > 0 && (
              <span className="absolute -top-0.5 -right-0.5 h-4 min-w-4 px-1 rounded-full bg-accent text-accent-foreground text-[10px] font-bold flex items-center justify-center">
                {count}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={`md:hidden fixed inset-0 z-50 transition-opacity ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
      >
        <div className="absolute inset-0 bg-foreground/40" onClick={() => setOpen(false)} />
        <div
          className={`absolute left-0 top-0 h-full w-[82%] max-w-sm bg-background shadow-warm p-6 transition-transform duration-300 ${open ? "translate-x-0" : "-translate-x-full"}`}
        >
          <div className="flex items-center justify-between mb-8">
            <span className="inline-flex items-center justify-center bg-background/80 p-1 rounded">
              <img src={logo} alt="Maison Izuwa" className="h-10 block" />
            </span>
            <button onClick={() => setOpen(false)} aria-label="Fermer">
              <X className="h-6 w-6" />
            </button>
          </div>
          <nav className="flex flex-col gap-1">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="py-3 text-lg font-display border-b border-border/50 text-foreground hover:text-accent"
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
