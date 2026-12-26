import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { getPortfolioProjects } from "@/content/portfolio";
import { PortfolioGallery } from "@/features/portfolio/PortfolioGallery";

export const metadata: Metadata = {
  title: "Nasze realizacje",
  description:
    "Zobacz przykładowe porównania przed i po renowacji powierzchni. Filtruj realizacje według materiału.",
};

export default function PortfolioPage() {
  return (
    <>
      <section className="bg-ink py-16 text-white">
        <div className="container-forma">
          <p className="tech-label">Portfolio</p>
          <h1 className="display mt-3 text-4xl md:text-6xl">Nasze realizacje.</h1>
          <p className="mt-4 max-w-xl text-white/65">
            Zobacz, jak przywracamy powierzchniom ich pierwotny wygląd.
          </p>
        </div>
      </section>
      <section className="bg-paper py-12">
        <div className="container-forma">
          <PortfolioGallery projects={getPortfolioProjects()} />
        </div>
      </section>
      <section className="bg-ink py-14 text-white">
        <div className="container-forma flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="tech-label">Wycena ze zdjęć</p>
            <h2 className="display mt-3 text-4xl md:text-5xl">Masz podobne uszkodzenie?</h2>
          </div>
          <Button href="/#kontakt">Poproś o wycenę</Button>
        </div>
      </section>
    </>
  );
}
