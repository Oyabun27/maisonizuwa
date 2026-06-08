import { createContext, useContext, useEffect, useState, ReactNode } from "react";

type Ctx = {
  ids: string[];
  has: (id: string) => boolean;
  toggle: (id: string) => void;
};

const WishlistCtx = createContext<Ctx | null>(null);

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<string[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("izuwa-wishlist");
      if (raw) setIds(JSON.parse(raw));
    } catch {}
  }, []);
  useEffect(() => {
    localStorage.setItem("izuwa-wishlist", JSON.stringify(ids));
  }, [ids]);

  const has = (id: string) => ids.includes(id);
  const toggle = (id: string) =>
    setIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  return <WishlistCtx.Provider value={{ ids, has, toggle }}>{children}</WishlistCtx.Provider>;
}

export function useWishlist() {
  const v = useContext(WishlistCtx);
  if (!v) throw new Error("useWishlist outside WishlistProvider");
  return v;
}
