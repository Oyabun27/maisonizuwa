import { useEffect, useState } from "react";
import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { toast } from "sonner";
import {
  Loader2,
  ShoppingBag,
  Receipt,
  Heart,
  Ticket,
  Settings,
  LogOut,
  Sparkles,
  Trash2,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";
import { useWishlist } from "@/lib/wishlist";
import { useCart } from "@/lib/cart";
import { products } from "@/lib/products";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/compte")({
  head: () => ({
    meta: [
      { title: "Mon compte — Maison Izuwa" },
      { name: "description", content: "Gérez vos commandes, favoris, codes promo et paramètres de compte." },
    ],
  }),
  component: ComptePage,
});

type Profile = {
  id: string;
  full_name: string | null;
  phone: string | null;
  address: string | null;
  city: string | null;
  postal_code: string | null;
  country: string | null;
  points: number;
};

type Order = {
  id: string;
  status: string;
  total: number;
  currency: string;
  items: Array<{ id?: string; name?: string; quantity?: number; price?: number }>;
  created_at: string;
};

type Tx = {
  id: string;
  amount: number;
  currency: string;
  type: string;
  status: string;
  description: string | null;
  created_at: string;
};

type Promo = {
  id: string;
  code: string;
  discount_percent: number | null;
  discount_amount: number | null;
  used: boolean;
  expires_at: string | null;
};

function ComptePage() {
  const { user, loading, signOut } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [txs, setTxs] = useState<Tx[]>([]);
  const [promos, setPromos] = useState<Promo[]>([]);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!loading && !user) navigate({ to: "/auth" });
  }, [user, loading, navigate]);

  useEffect(() => {
    if (!user) return;
    (async () => {
      const [p, o, t, pr] = await Promise.all([
        supabase.from("profiles").select("*").eq("id", user.id).maybeSingle(),
        supabase.from("orders").select("*").eq("user_id", user.id).order("created_at", { ascending: false }),
        supabase.from("transactions").select("*").eq("user_id", user.id).order("created_at", { ascending: false }),
        supabase.from("user_promo_codes").select("*").eq("user_id", user.id).order("created_at", { ascending: false }),
      ]);
      if (p.data) setProfile(p.data as Profile);
      if (o.data) setOrders(o.data as Order[]);
      if (t.data) setTxs(t.data as Tx[]);
      if (pr.data) setPromos(pr.data as Promo[]);
    })();
  }, [user]);

  if (loading || !user) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader2 className="size-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  const initials = (profile?.full_name || user.email || "?")
    .split(" ")
    .map((s) => s[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const saveProfile = async () => {
    if (!profile) return;
    setBusy(true);
    const { error } = await supabase
      .from("profiles")
      .update({
        full_name: profile.full_name,
        phone: profile.phone,
        address: profile.address,
        city: profile.city,
        postal_code: profile.postal_code,
        country: profile.country,
      })
      .eq("id", user.id);
    setBusy(false);
    if (error) toast.error(error.message);
    else toast.success("Profil mis à jour");
  };

  const updatePassword = async (newPwd: string) => {
    if (newPwd.length < 6) return toast.error("6 caractères minimum");
    setBusy(true);
    const { error } = await supabase.auth.updateUser({ password: newPwd });
    setBusy(false);
    if (error) toast.error(error.message);
    else toast.success("Mot de passe modifié");
  };

  return (
    <div className="min-h-[calc(100vh-5rem)] bg-gradient-to-br from-background via-secondary/20 to-background">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10">
        {/* Header card */}
        <div className="bg-card border border-border rounded-2xl p-6 md:p-8 shadow-warm flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-8">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 rounded-full bg-gradient-to-br from-primary to-accent text-primary-foreground flex items-center justify-center font-display text-xl">
              {initials}
            </div>
            <div>
              <h1 className="font-display text-2xl text-primary">
                Bonjour {profile?.full_name?.split(" ")[0] || "ami"}
              </h1>
              <p className="text-sm text-muted-foreground">{user.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent border border-accent/20">
              <Sparkles className="size-4" />
              <span className="font-semibold">{profile?.points ?? 0} pts</span>
            </div>
            <Button variant="outline" onClick={async () => { await signOut(); navigate({ to: "/" }); }}>
              <LogOut className="size-4" />
              Déconnexion
            </Button>
          </div>
        </div>

        <Tabs defaultValue="orders" className="w-full">
          <TabsList className="w-full justify-start overflow-x-auto h-auto bg-card border border-border p-1 rounded-xl">
            <TabsTrigger value="orders" className="gap-2"><ShoppingBag className="size-4" />Commandes</TabsTrigger>
            <TabsTrigger value="tx" className="gap-2"><Receipt className="size-4" />Transactions</TabsTrigger>
            <TabsTrigger value="wish" className="gap-2"><Heart className="size-4" />Favoris</TabsTrigger>
            <TabsTrigger value="promo" className="gap-2"><Ticket className="size-4" />Promo</TabsTrigger>
            <TabsTrigger value="settings" className="gap-2"><Settings className="size-4" />Paramètres</TabsTrigger>
          </TabsList>

          {/* Orders */}
          <TabsContent value="orders" className="mt-6">
            <SectionCard title="Mes commandes" empty={orders.length === 0} emptyMsg="Aucune commande pour l'instant.">
              <div className="space-y-3">
                {orders.map((o) => (
                  <div key={o.id} className="border border-border rounded-xl p-4 bg-card flex items-center justify-between gap-4">
                    <div>
                      <p className="font-medium">Commande #{o.id.slice(0, 8)}</p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(o.created_at).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}
                        {" · "}{o.items.length} article(s)
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-display text-lg text-primary">{Number(o.total).toFixed(2)} €</p>
                      <Badge variant="secondary" className="mt-1">{o.status}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </SectionCard>
          </TabsContent>

          {/* Transactions */}
          <TabsContent value="tx" className="mt-6">
            <SectionCard title="Historique des transactions" empty={txs.length === 0} emptyMsg="Aucune transaction enregistrée.">
              <div className="divide-y divide-border border border-border rounded-xl bg-card">
                {txs.map((t) => (
                  <div key={t.id} className="p-4 flex items-center justify-between gap-4">
                    <div>
                      <p className="font-medium capitalize">{t.description || t.type}</p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(t.created_at).toLocaleString("fr-FR")}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className={`font-semibold ${Number(t.amount) >= 0 ? "text-primary" : "text-destructive"}`}>
                        {Number(t.amount) >= 0 ? "+" : ""}{Number(t.amount).toFixed(2)} {t.currency}
                      </p>
                      <p className="text-xs text-muted-foreground">{t.status}</p>
                    </div>
                  </div>
                ))}
              </div>
            </SectionCard>
          </TabsContent>

          {/* Wishlist */}
          <TabsContent value="wish" className="mt-6">
            <WishlistTab />
          </TabsContent>

          {/* Promo */}
          <TabsContent value="promo" className="mt-6">
            <SectionCard title="Codes promo & points" empty={promos.length === 0} emptyMsg="Vous n'avez pas encore de code promo.">
              <div className="grid sm:grid-cols-2 gap-3">
                {promos.map((p) => (
                  <div key={p.id} className={`relative overflow-hidden rounded-xl p-5 border ${p.used ? "border-border bg-muted/40" : "border-accent/30 bg-gradient-to-br from-accent/10 to-primary/5"}`}>
                    <Ticket className="absolute -right-3 -top-3 size-20 text-accent/10" />
                    <p className="text-xs uppercase tracking-wider text-muted-foreground mb-1">Code</p>
                    <p className="font-display text-2xl text-primary">{p.code}</p>
                    <p className="text-sm mt-2 text-foreground/80">
                      {p.discount_percent ? `-${p.discount_percent}%` : p.discount_amount ? `-${p.discount_amount}€` : "Avantage"}
                    </p>
                    <div className="flex items-center justify-between mt-3 text-xs text-muted-foreground">
                      <span>{p.expires_at ? `Expire le ${new Date(p.expires_at).toLocaleDateString("fr-FR")}` : "Sans expiration"}</span>
                      {p.used && <Badge variant="secondary">Utilisé</Badge>}
                    </div>
                  </div>
                ))}
              </div>
            </SectionCard>
          </TabsContent>

          {/* Settings */}
          <TabsContent value="settings" className="mt-6">
            <div className="grid md:grid-cols-2 gap-6">
              <SectionCard title="Informations personnelles">
                {profile && (
                  <div className="space-y-3">
                    <Field label="Nom complet" value={profile.full_name ?? ""} onChange={(v) => setProfile({ ...profile, full_name: v })} />
                    <Field label="Téléphone" value={profile.phone ?? ""} onChange={(v) => setProfile({ ...profile, phone: v })} />
                    <Field label="Adresse" value={profile.address ?? ""} onChange={(v) => setProfile({ ...profile, address: v })} />
                    <div className="grid grid-cols-2 gap-3">
                      <Field label="Code postal" value={profile.postal_code ?? ""} onChange={(v) => setProfile({ ...profile, postal_code: v })} />
                      <Field label="Ville" value={profile.city ?? ""} onChange={(v) => setProfile({ ...profile, city: v })} />
                    </div>
                    <Field label="Pays" value={profile.country ?? ""} onChange={(v) => setProfile({ ...profile, country: v })} />
                    <Button onClick={saveProfile} disabled={busy} className="w-full">
                      {busy && <Loader2 className="size-4 animate-spin" />}
                      Enregistrer
                    </Button>
                  </div>
                )}
              </SectionCard>

              <SectionCard title="Sécurité">
                <PasswordForm onSubmit={updatePassword} busy={busy} email={user.email ?? ""} />
              </SectionCard>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

function SectionCard({ title, children, empty, emptyMsg }: { title: string; children: React.ReactNode; empty?: boolean; emptyMsg?: string }) {
  return (
    <div className="bg-card border border-border rounded-2xl p-6 shadow-warm">
      <h2 className="font-display text-xl text-primary mb-4">{title}</h2>
      {empty ? <p className="text-sm text-muted-foreground py-6 text-center">{emptyMsg}</p> : children}
    </div>
  );
}

function Field({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div className="space-y-1.5">
      <Label>{label}</Label>
      <Input value={value} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}

function PasswordForm({ onSubmit, busy, email }: { onSubmit: (pwd: string) => void; busy: boolean; email: string }) {
  const [pwd, setPwd] = useState("");
  return (
    <div className="space-y-3">
      <div className="space-y-1.5">
        <Label>Email</Label>
        <Input value={email} disabled />
      </div>
      <div className="space-y-1.5">
        <Label>Nouveau mot de passe</Label>
        <Input type="password" value={pwd} onChange={(e) => setPwd(e.target.value)} placeholder="••••••••" />
      </div>
      <Button
        onClick={() => { onSubmit(pwd); setPwd(""); }}
        disabled={busy || pwd.length < 6}
        variant="outline"
        className="w-full"
      >
        Modifier le mot de passe
      </Button>
    </div>
  );
}

function WishlistTab() {
  const { ids, toggle } = useWishlist();
  const { add } = useCart();
  const items = products.filter((p) => ids.includes(p.id));

  if (items.length === 0) {
    return (
      <SectionCard title="Mes favoris" empty emptyMsg="Vous n'avez pas encore d'article en favori.">
        <Link to="/boutique" className="text-accent underline">Découvrir la boutique</Link>
      </SectionCard>
    );
  }

  return (
    <SectionCard title="Mes favoris">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((p) => (
          <div key={p.id} className="border border-border rounded-xl overflow-hidden bg-card group">
            <div className="aspect-square overflow-hidden">
              <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
            </div>
            <div className="p-4 space-y-2">
              <p className="font-medium">{p.name}</p>
              <p className="font-display text-primary">{p.price} €</p>
              <div className="flex gap-2">
                <Button size="sm" className="flex-1" onClick={() => add(p)}>Ajouter</Button>
                <Button size="sm" variant="ghost" onClick={() => toggle(p.id)} aria-label="Retirer">
                  <Trash2 className="size-4" />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </SectionCard>
  );
}
