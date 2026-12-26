import { withBasePath } from "@/lib/utils/paths";
import type { PortfolioProject } from "@/types/portfolio";

const placeholderBefore = withBasePath("/images/placeholder-before.svg");
const placeholderAfter = withBasePath("/images/placeholder-after.svg");

export const portfolioProjects: PortfolioProject[] = [
  {
    id: "p1",
    slug: "rekonstrukcja-krawedzi-blatu",
    title: "Rekonstrukcja krawędzi blatu",
    description:
      "Odtworzenie uszkodzonej krawędzi wraz z rekonstrukcją naturalnego użylenia kamienia.",
    material: "Marmur naturalny",
    category: "Kamień",
    beforeImage: placeholderBefore,
    afterImage: placeholderAfter,
    imageAlt: "Porównanie przed i po rekonstrukcji krawędzi blatu",
    featured: true,
    displayOrder: 1,
  },
  {
    id: "p2",
    slug: "naprawa-odprysku-wanny",
    title: "Naprawa odprysku wanny",
    description:
      "Wypełnienie ubytku i precyzyjne dopasowanie bieli oraz stopnia połysku.",
    material: "Konglomerat sanitarny",
    category: "Akryl",
    beforeImage: placeholderBefore,
    afterImage: placeholderAfter,
    imageAlt: "Porównanie przed i po naprawie odprysku wanny",
    featured: true,
    displayOrder: 2,
  },
  {
    id: "p3",
    slug: "renowacja-drewnianego-frontu",
    title: "Renowacja drewnianego frontu",
    description:
      "Usunięcie głębokiego zarysowania z odtworzeniem ciągłości rysunku słojów.",
    material: "Dąb olejowany",
    category: "Drewno",
    beforeImage: placeholderBefore,
    afterImage: placeholderAfter,
    imageAlt: "Porównanie przed i po renowacji drewnianego frontu",
    featured: true,
    displayOrder: 3,
  },
  {
    id: "p4",
    slug: "rekonstrukcja-naroznika-plytki",
    title: "Rekonstrukcja narożnika płytki",
    description:
      "Odbudowa wykruszonego narożnika przy fugowaniu bez konieczności kucia i wymiany płyty.",
    material: "Gres wielkoformatowy",
    category: "Ceramika",
    beforeImage: placeholderBefore,
    afterImage: placeholderAfter,
    imageAlt: "Porównanie przed i po rekonstrukcji narożnika płytki",
    featured: true,
    displayOrder: 4,
  },
  {
    id: "p5",
    slug: "naprawa-blatu-laminowanego",
    title: "Naprawa blatu laminowanego",
    description:
      "Uzupełnienie miejscowego uszkodzenia laminatu z dopasowaniem koloru i faktury.",
    material: "Laminat",
    category: "Laminat",
    beforeImage: placeholderBefore,
    afterImage: placeholderAfter,
    imageAlt: "Porównanie przed i po naprawie blatu laminowanego",
    featured: true,
    displayOrder: 5,
  },
  {
    id: "p6",
    slug: "renowacja-parapetu",
    title: "Renowacja parapetu",
    description:
      "Naprawa miejscowego uszkodzenia parapetu z zachowaniem istniejącej powierzchni.",
    material: "Kamień",
    category: "Kamień",
    beforeImage: placeholderBefore,
    afterImage: placeholderAfter,
    imageAlt: "Porównanie przed i po renowacji parapetu",
    featured: true,
    displayOrder: 6,
  },
];

export function getFeaturedProjects() {
  return portfolioProjects
    .filter((project) => project.featured)
    .sort((a, b) => a.displayOrder - b.displayOrder);
}

export function getPortfolioProjects() {
  return [...portfolioProjects].sort((a, b) => a.displayOrder - b.displayOrder);
}
