import shea from "@/assets/p-shea.jpg";
import baobab from "@/assets/p-baobab.jpg";
import savon from "@/assets/p-savon.jpg";
import bissap from "@/assets/p-bissap.jpg";
import oil from "@/assets/p-oil.jpg";
import wax from "@/assets/p-wax.jpg";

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
    id: "shea",
    name: "Beurre de Karité Brut",
    price: 18,
    image: shea,
    category: "Santé & Beauté",
    description:
      "Beurre de karité 100% pur, non raffiné, récolté à la main au Burkina Faso. Nourrit, répare et protège la peau et les cheveux.",
  },
  {
    id: "baobab",
    name: "Poudre de Baobab Bio",
    price: 22,
    image: baobab,
    category: "Santé & Beauté",
    isNew: true,
    description:
      "Superfruit africain riche en vitamine C, fibres et antioxydants. Idéal en smoothies, yaourts ou cures détox.",
  },
  {
    id: "savon",
    name: "Savon Noir Africain",
    price: 14,
    image: savon,
    category: "Santé & Beauté",
    description:
      "Savon noir traditionnel à base de beurre de karité et cendres de plantain. Purifie en profondeur et apaise les peaux sensibles.",
  },
  {
    id: "bissap",
    name: "Bissap Hibiscus Premium",
    price: 12,
    image: bissap,
    category: "Épicerie",
    isNew: true,
    description:
      "Fleurs d'hibiscus séchées, sélection premium. Pour des infusions vitaminées, boissons fraîches ou desserts colorés.",
  },
  {
    id: "oil",
    name: "Huile de Baobab Pure",
    price: 28,
    image: oil,
    category: "Santé & Beauté",
    description:
      "Huile précieuse pressée à froid. Riche en oméga 3, 6 et 9, elle régénère, nourrit et redonne souplesse à la peau.",
  },
  {
    id: "wax",
    name: "Pochette Wax Tissée",
    price: 35,
    image: wax,
    category: "Accessoires",
    isNew: true,
    description:
      "Pochette artisanale en tissu wax authentique, doublée et finition main. Pièce unique aux motifs vibrants.",
  },
];
