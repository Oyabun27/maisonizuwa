import baobabPure from "@/assets/WhatsApp Image 2026-06-11 at 19.53.49.jpeg";
import baobabHibiscus from "@/assets/WhatsApp Image 2026-06-11 at 19.53.49 (2).jpeg";
import baobabVanille from "@/assets/WhatsApp Image 2026-06-11 at 19.53.50.jpeg";
import baobabMoringa from "@/assets/WhatsApp Image 2026-06-11 at 19.53.49 (1).jpeg";
import pBissap from "@/assets/p-bissap.jpg";
import pOil from "@/assets/p-oil.jpg";
import pSavon from "@/assets/p-savon.jpg";
import pShea from "@/assets/p-shea.jpg";
import pWax from "@/assets/p-wax.jpg";

export type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  description: string;
  isNew?: boolean;
};

export const products: Product[] = [
  {
    id: "baobab-pur",
    name: "Poudre de Baobab Pure",
    price: 16,
    image: baobabPure,
    category: "Superaliments",
    description:
      "Pulpe de baobab 100% pure, naturellement riche en vitamine C et en fibres. Idéale en smoothies, jus et recettes bien-être pour soutenir l'immunité et la digestion.",
  },
  {
    id: "baobab-hibiscus",
    name: "Poudre de Baobab & Hibiscus",
    price: 18,
    image: baobabHibiscus,
    category: "Superaliments",
    isNew: true,
    description:
      "Mélange fruité de baobab et d'hibiscus, plein d'antioxydants. Parfait en infusion, smoothies ou recettes vitaminées.",
  },
  {
    id: "baobab-vanille",
    name: "Poudre de Baobab Vanille",
    price: 20,
    image: baobabVanille,
    category: "Superaliments",
    description:
      "Poudre de baobab subtilement parfumée à la vanille. Source naturelle de fibres et de minéraux, elle se marie aux boissons, yaourts et porridge.",
  },
  {
    id: "baobab-moringa",
    name: "Poudre de Baobab & Moringa",
    price: 20,
    image: baobabMoringa,
    category: "Superaliments",
    description:
      "Association puissante de baobab et moringa pour un boost quotidien. Riche en nutriments et antioxydants, parfaite pour une routine santé équilibrée.",
  },
  {
    id: "bissap-infusion",
    name: "Fleurs de Bissap",
    price: 14,
    image: pBissap,
    category: "Superaliments",
    isNew: true,
    description:
      "Fleurs de bissap séchées pour infusions délicieuses et antioxydantes. Riche en vitamine C, reconnue pour ses bienfaits digestifs et tonifiants.",
  },
  {
    id: "huile-naturelle",
    name: "Huile Corporelle Naturelle",
    price: 24,
    image: pOil,
    category: "Routine féminine",
    description:
      "Huile corporelle à base d'ingrédients naturels africains. Nourrit, hydrate et sublime la peau avec un parfum délicat et apaisant.",
  },
  {
    id: "savon-artisanal",
    name: "Savon Artisanal",
    price: 12,
    image: pSavon,
    category: "Routine féminine",
    isNew: true,
    description:
      "Savon artisanal confectionné avec soin à base d'huiles naturelles et de plantes africaines. Doux pour tous les types de peau.",
  },
  {
    id: "beurre-shea",
    name: "Beurre de Karité Pur",
    price: 18,
    image: pShea,
    category: "Routine féminine",
    description:
      "Beurre de karité naturel et non raffiné. Hydrate et nourrit la peau en profondeur. Idéal pour les lèvres, le visage et le corps.",
  },
  {
    id: "cire-cheveux",
    name: "Cire Coiffante Naturelle",
    price: 16,
    image: pWax,
    category: "Accessoires",
    description:
      "Cire coiffante à base de produits naturels pour un tenue forte et souple. Parfait pour tous les types de cheveux.",
  },
];

