export const portfolioCategories = [
  "Wszystkie",
  "Kamień",
  "Ceramika",
  "Drewno",
  "Laminat",
  "Akryl",
  "Metal",
  "Pozostałe",
] as const;

export type PortfolioCategory = Exclude<
  (typeof portfolioCategories)[number],
  "Wszystkie"
>;

export type PortfolioProject = {
  id: string;
  slug: string;
  title: string;
  description: string;
  material: string;
  category: PortfolioCategory;
  beforeImage: string;
  afterImage: string;
  imageAlt: string;
  featured: boolean;
  displayOrder: number;
};
