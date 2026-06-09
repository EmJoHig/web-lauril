import type { Product } from "../types/product";

import aceImage from "../assets/img-cards/ACE.png";
import alcoholImage from "../assets/img-cards/ALCOHOL.png";
import arielImage from "../assets/img-cards/ARIEL.png";
import cloroImage from "../assets/img-cards/cloro.webp";
import detergentImage from "../assets/img-cards/DETERG-PLAT.png";
import futureImage from "../assets/img-cards/FUTURE.png";
import skipImage from "../assets/img-cards/SKIP.png";
import suavizanteBlancoImage from "../assets/img-cards/SUAVIZ-B.png";
import suavizanteCelesteImage from "../assets/img-cards/SUAVIZ-C.png";

import desengBlImage from "../assets/img-cards/DESENG-BL.png";
import detergUltraImage from "../assets/img-cards/DETERG-ULTRA.png";
import jabonManosImage from "../assets/img-cards/JABON-MANOS.png";
import quitamanchasImage from "../assets/img-cards/QUITAMAN.png";
import desodoranteImage from "../assets/img-cards/DESOD-PISO.png";

export const PRODUCTS_DATA: Product[] = [
  {
    id: 21,
    name: "ALCOHOL A GRANEL X 1 LT",
    categoryCode: "alcoholes-desinfectantes",
    category: "Alcoholes y Desinfectantes",
    presentation: "Bidón 5 Litros",
    price: 3600,
    badge: "96% Pureza",
    badgeType: "eco",
    description:
      "Alcohol etílico de primera calidad ideal para la desinfección, preparación de soluciones sanitizantes y limpieza general.",
    image: "🧪",
    imageUrl: alcoholImage
  },
  {
    id: 16,
    name: "BAJA ESPUMA ÓPTICO X 1 LT",
    categoryCode: "jabones-ropa",
    category: "Jabón para ropa",
    presentation: "Bidón 5 Litros",
    price: 5100,
    badge: "Celeste Oscuro",
    badgeType: "bestseller",
    description:
      "Jabón líquido de baja espuma con abrillantador óptico. Ideal para realzar la blancura y la intensidad de los colores.",
    image: "🔵",
    imageUrl: skipImage
  },
  {
    id: 17,
    name: "BAJA ESPUMA PREMIUM X 1 LT",
    categoryCode: "jabones-ropa",
    category: "Jabón para ropa",
    presentation: "Bidón 5 Litros",
    price: 5500,
    badge: "Color Violeta",
    badgeType: "factory",
    description:
      "Fórmula de lavado avanzado con una fragancia violeta premium que perdura intensamente en las prendas.",
    image: "🟣",
    imageUrl: aceImage
  },
  {
    id: 18,
    name: "BAJA ESPUMA SUPER PREMIUM X 1 LT",
    categoryCode: "jabones-ropa",
    category: "Jabón para ropa",
    presentation: "Bidón 5 Litros",
    price: 6000,
    badge: "Beige Claro",
    badgeType: "eco",
    description:
      "Nuestra máxima categoría en jabón baja espuma. Remoción total de suciedad difícil garantizando el máximo cuidado de telas delicadas.",
    image: "🟤",
    imageUrl: futureImage
  },
  {
    id: 5,
    name: "BAJA ESPUMA TRADICIONAL X 1 LT",
    categoryCode: "jabones-ropa",
    category: "Jabón para ropa",
    presentation: "Bidón 5 Litros",
    price: 4900,
    badge: "Verde Oscuro",
    badgeType: "promo",
    description:
      "Jabón líquido de baja espuma tradicional. Remueve manchas difíciles protegiendo las fibras textiles y dejando un fresco aroma.",
    image: "🟢",
    imageUrl: arielImage
  },
  {
    id: 4,
    name: "CLORO X 1 LT",
    categoryCode: "cloro",
    category: "Cloro",
    presentation: "Bidón 5 Litros",
    price: 3400,
    badge: "Más Vendido",
    badgeType: "bestseller",
    description:
      "Cloro líquido de alta pureza ideal para el mantenimiento óptimo del agua de piscinas y la desinfección profunda de superficies.",
    image: "💦",
    imageUrl: cloroImage
  },
  {
    id: 20,
    name: "DESENGRASANTE BL X 1 LT",
    categoryCode: "desengrasantes",
    category: "Desengrasantes",
    presentation: "Bidón 5 Litros",
    price: 3900,
    badge: "Fuerza Industrial",
    badgeType: "bestseller",
    description:
      "Desengrasante alcalino de acción ultra rápida para campanas de extracción, hornos, azulejos y limpieza pesada.",
    image: "🔥",
    imageUrl: desengBlImage
  },
  {
    id: 2,
    name: "DESODORANTE PARA PISO X 1 LT",
    categoryCode: "desodorantes-piso",
    category: "Desodorantes de piso",
    presentation: "Bidón 5 Litros",
    price: 2600,
    badge: "Rinde Más",
    badgeType: "eco",
    description:
      "Aroma concentrado de larga persistencia que perfuma tu hogar por horas. Desarrollado con esencias premium de alta fijación.",
    image: "🪻",
    fragrances: [
      "Lavanda",
      "Arpege",
      "Bebe",
      "Chicle",
      "Citronela",
      "Citrus",
      "Coco-vai",
      "Flores blancas",
      "Flores Amarillas",
      "Limón",
      "Lysoform",
      "Marino",
      "Naranja",
      "Uva"
    ],
    imageUrl: desodoranteImage
  },
  {
    id: 19,
    name: "DETERGENTE PREMIUM X 1 LT",
    categoryCode: "detergentes",
    category: "Detergentes",
    presentation: "Bidón 5 Litros",
    price: 4400,
    badge: "Fórmula Profesional",
    badgeType: "factory",
    description:
      "Detergente concentrado de grado premium para vajilla y superficies de cocina comerciales u hogares exigentes.",
    image: "🧴",
    imageUrl: detergentImage
  },
  {
    id: 15,
    name: "DETERGENTE ULTRA LIMÓN X 1 LT",
    categoryCode: "detergentes",
    category: "Detergentes",
    presentation: "Botella 1 Litro",
    price: 1650,
    badge: "Poder Desengrasante",
    badgeType: "factory",
    description:
      "Fórmula activa de alto rendimiento que remueve la grasa pesada al instante cuidando la piel de tus manos.",
    image: "🍋",
    imageUrl: detergUltraImage
  },
  {
    id: 7,
    name: "JABON PARA MANOS X 1 LT",
    categoryCode: "jabon-manos",
    category: "Jabón de manos",
    presentation: "Botella 1 Litro con Dosificador",
    price: 2100,
    badge: "PH Neutro",
    badgeType: "eco",
    description:
      "Fórmula cremosa e hidratante para el cuidado diario, higiene y suavidad de tu piel.",
    image: "🧼",
    fragrances: ["CHICLE", "CITRUS", "DOVE", "FRUTOS ROJOS"],
    imageUrl: jabonManosImage
  },
  {
    id: 8,
    name: "PERFUMINAS TEXTILES X 1 LT",
    categoryCode: "perfumeria",
    category: "Perfumería",
    presentation: "Gatillo 500ml",
    price: 1800,
    badge: "Aroma Premium",
    badgeType: "bestseller",
    description:
      "Perfumina textil de máxima persistencia para ropa de cama, cortinas, sillones y prendas de vestir. No mancha las telas.",
    image: "✨",
    fragrances: [
      "Lavanda",
      "Citrus",
      "Chicle",
      "Bebe",
      "Coniglio",
      "Flores Amarillas",
      "Naranja",
      "Limon",
      "Frutos Rojos",
      "Caricias de Algodon",
      "Uva",
      "Melon Banana",
      "Papaya",
      "Coco Vai"
    ],

  },
  {
    id: 10,
    name: "QUITAMANCHAS PRELAVADO CREMA X 1 LT",
    categoryCode: "jabones-ropa",
    category: "Jabón para ropa",
    presentation: "Botella 1 Litro",
    price: 2400,
    badge: "Prelavado",
    badgeType: "promo",
    description:
      "Quitamanchas en crema para aplicar antes del lavado. Ayuda a aflojar suciedad localizada y manchas difíciles en prendas.",
    image: "PRE",
    imageUrl: quitamanchasImage
  },
  {
    id: 9,
    name: "SUAVIZANTE BLANCO X 1 LT",
    categoryCode: "jabones-ropa",
    category: "Jabón para ropa",
    presentation: "Bidón 5 Litros",
    price: 4200,
    badge: "Fragancia Suave",
    badgeType: "factory",
    description:
      "Suavizante blanco para ropa de uso diario. Deja las prendas suaves, perfumadas y ayuda a reducir la estática.",
    image: "BL",
    imageUrl: suavizanteBlancoImage
  },
  {
    id: 6,
    name: "SUAVIZANTE CELESTE X 1 LT",
    categoryCode: "jabones-ropa",
    category: "Jabón para ropa",
    presentation: "Bidón 5 Litros",
    price: 4200,
    badge: "Fragancia Intensa",
    badgeType: "factory",
    description:
      "Aporta esponjosidad extrema a las fibras, reduce la estática y facilita notablemente el planchado de todas tus prendas.",
    image: "🌸",
    imageUrl: suavizanteCelesteImage
  }
];
