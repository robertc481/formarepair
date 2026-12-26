import { ProjectCarousel } from "@/features/portfolio/ProjectCarousel";
import { getFeaturedProjects } from "@/content/portfolio";

export function FeaturedPortfolio() {
  return (
    <section id="realizacje" className="bg-paper py-20">
      <div className="container-forma">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="tech-label">01 / Realizacje</p>
            <h2 className="display mt-3 text-4xl md:text-6xl">Zobacz różnicę.</h2>
          </div>
          <p className="text-sm text-muted">Przesuń suwak i sprawdź efekt naprawy.</p>
        </div>
        <ProjectCarousel projects={getFeaturedProjects()} />
      </div>
    </section>
  );
}
