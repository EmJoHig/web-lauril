export type CategoryCode =
  | "all"
  | "desodorantes-piso"
  | "cloro"
  | "jabones-ropa"
  | "jabon-manos"
  | "detergentes"
  | "desengrasantes"
  | "perfumeria"
  | "alcoholes-desinfectantes";

export type Category = {
  code: CategoryCode;
  name: string;
  icon: string;
  aliases?: string[];
};

export const CATEGORIES: Category[] = [
  { code: "all", name: "Todos", icon: "✨", aliases: ["Todos"] },
  {
    code: "desodorantes-piso",
    name: "Desodorantes de piso",
    icon: "🌲",
    aliases: ["Desodorantes de piso"]
  },
  { code: "cloro", name: "Cloro", icon: "💦", aliases: ["Cloro"] },
  {
    code: "jabones-ropa",
    name: "Jabones para ropa",
    icon: "👕",
    aliases: ["Jabón para ropa", "Jabones para ropa"]
  },
  {
    code: "jabon-manos",
    name: "Jabón de manos",
    icon: "🧼",
    aliases: ["Jabón de manos"]
  },
  {
    code: "detergentes",
    name: "Detergentes",
    icon: "🍋",
    aliases: ["Detergentes"]
  },
  {
    code: "desengrasantes",
    name: "Desengrasantes",
    icon: "🔥",
    aliases: ["Desengrasantes"]
  },
  {
    code: "perfumeria",
    name: "Perfumería",
    icon: "✨",
    aliases: ["Perfumería"]
  },
  {
    code: "alcoholes-desinfectantes",
    name: "Alcohol y Desinfectantes",
    icon: "🧪",
    aliases: ["Alcoholes y Desinfectantes", "Alcohol y Desinfectantes"]
  }
];

export function getCategoryCode(value: string | null): CategoryCode {
  if (!value) {
    return "all";
  }

  const normalizedValue = value.trim().toLowerCase();
  const category = CATEGORIES.find((cat) => {
    return (
      cat.code === normalizedValue ||
      cat.name.toLowerCase() === normalizedValue ||
      cat.aliases?.some((alias) => alias.toLowerCase() === normalizedValue)
    );
  });

  return category?.code ?? "all";
}

export function getCategoryName(code: CategoryCode): string {
  return CATEGORIES.find((cat) => cat.code === code)?.name ?? "Todos";
}
