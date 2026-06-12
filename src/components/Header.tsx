import { useRef, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Search, ShoppingCart, User, Menu, X, LogOut, LogIn, UserPlus, LayoutDashboard } from "lucide-react";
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

const mobileLinks = [
  { to: "/", label: "Superaliments" },
  { to: "/produits", label: "Tous les super aliments" },
  { to: "/bestsellers", label: "Bestsellers" },
  { to: "/routine-feminine", label: "Routine féminine" },
  { to: "/coffrets", label: "Nos Coffrets" },
  { to: "/accessoires", label: "Accessoires" },
  { to: "/recette-et-astuce", label: "Recette et Astuce" },
  { to: "/histoire", label: "Notre Histoire" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const [superalimentsOpen, setSuperalimentsOpen] = useState(false);
  const closeTimer = useRef<number | null>(null);
  const { count, setOpen: setCartOpen } = useCart();
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const openSuperaliments = () => {
    if (closeTimer.current) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    setSuperalimentsOpen(true);
  };

  const closeSuperaliments = () => {
    if (closeTimer.current) {
      window.clearTimeout(closeTimer.current);
    }
    closeTimer.current = window.setTimeout(() => {
      setSuperalimentsOpen(false);
      closeTimer.current = null;
    }, 100);
  };

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-background/80 border-b border-border/50">
      <div className="mx-auto max-w-full px-[10px] h-16 md:h-20 flex items-center justify-between">
        {/* Mobile: hamburger */}
        <button
          className="md:hidden p-2 -ml-2 text-foreground"
          onClick={() => setOpen(true)}
          aria-label="Ouvrir le menu"
        >
          <Menu className="h-6 w-6" />
        </button>

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 md:flex-none justify-center md:justify-start">
          <span className="inline-flex items-center justify-center bg-background/80 p-1 rounded">
            <img src={logo} alt="Maison Izuwa" className="h-10 md:h-12 w-auto block" />
          </span>
          <span className="hidden md:inline font-display text-xl font-semibold text-primary">
            Maison Izuwa
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex flex-1 justify-center mx-[16px] items-center gap-6 text-base font-medium">
          <Link
            to="/"
            className="text-foreground/80 hover:text-accent transition-colors relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-accent hover:after:w-full after:transition-all"
            activeProps={{ className: "text-accent" }}
          >
            Accueil
          </Link>
          <div
            className="relative"
            onMouseEnter={openSuperaliments}
            onMouseLeave={closeSuperaliments}
          >
            <DropdownMenu open={superalimentsOpen} onOpenChange={(open) => {
              if (closeTimer.current) {
                window.clearTimeout(closeTimer.current);
                closeTimer.current = null;
              }
              setSuperalimentsOpen(open);
            }}>
              <DropdownMenuTrigger asChild>
                <button
                  className="text-foreground/80 hover:text-accent transition-colors relative px-2 py-1"
                  aria-label="Superaliments"
                >
                  Superaliments
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="min-w-[14rem]">
                <DropdownMenuItem asChild>
                  <Link to="/produits">Tous les super aliments</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/bestsellers">Bestsellers</Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          <Link
            to="/routine-feminine"
            className="text-foreground/80 hover:text-accent transition-colors relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-accent hover:after:w-full after:transition-all"
            activeProps={{ className: "text-accent" }}
          >
            Routine féminine
          </Link>
          <Link
            to="/coffrets"
            className="text-foreground/80 hover:text-accent transition-colors relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-accent hover:after:w-full after:transition-all"
            activeProps={{ className: "text-accent" }}
          >
            Nos Coffrets
          </Link>
          <Link
            to="/accessoires"
            className="text-foreground/80 hover:text-accent transition-colors relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-accent hover:after:w-full after:transition-all"
            activeProps={{ className: "text-accent" }}
          >
            Accessoires
          </Link>
        </nav>

        <div className="hidden md:flex items-center gap-3 ml-4 mr-4">
          <div className="relative text-foreground/70 focus-within:text-foreground">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2" />
            <input
              type="search"
              aria-label="Recherche"
              placeholder="Rechercher"
              className="w-72 rounded-full border border-border/70 bg-background/90 py-2 pl-10 pr-4 text-sm text-foreground placeholder:text-foreground/50 outline-none transition-shadow focus:border-accent focus:shadow-sm"
            />
          </div>
        </div>

        {/* Right icons */}
        <div className="flex items-center gap-2 md:gap-3">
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
            {mobileLinks.map((l) => (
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
