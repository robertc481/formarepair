"use client";

import { useMemo, useState } from "react";
import { BeforeAfterSlider } from "@/features/portfolio/BeforeAfterSlider";
import {
  portfolioCategories,
  type PortfolioCategory,
  type PortfolioProject,
} from "@/types/portfolio";

export function PortfolioGallery({ projects }: { projects: PortfolioProject[] }) {
  const available = useMemo(() => {
    const used = new Set(projects.map((project) => project.category));
    return portfolioCategories.filter(
      (category) => category === "Wszystkie" || used.has(category as PortfolioCategory),
    );
  }, [projects]);
  const [category, setCategory] = useState<(typeof portfolioCategories)[number]>("Wszystkie");
  const [visible, setVisible] = useState(4);
  const [active, setActive] = useState<PortfolioProject | null>(null);

  const filtered =
    category === "Wszystkie"
      ? projects
      : projects.filter((project) => project.category === category);
  const shown = filtered.slice(0, visible);

  return (
    <div>
      <div className="flex gap-5 overflow-x-auto border-b border-line pb-3" role="tablist">
        {available.map((item) => (
          <button
            key={item}
            type="button"
            role="tab"
            aria-selected={category === item}
            className={`shrink-0 pb-2 text-sm ${
              category === item ? "border-b-2 border-copper font-semibold" : "text-muted"
            }`}
            onClick={() => {
              setCategory(item);
              setVisible(4);
            }}
          >
            {item}
          </button>
        ))}
      </div>

      {shown.length === 0 ? (
        <p className="py-16 text-center text-muted">Brak realizacji w tej kategorii.</p>
      ) : (
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          {shown.map((project) => (
            <article key={project.id}>
              <BeforeAfterSlider
                beforeSrc={project.beforeImage}
                afterSrc={project.afterImage}
                alt={project.imageAlt}
              />
              <button
                type="button"
                className="mt-3 text-xs tracking-[0.14em] uppercase"
                onClick={() => setActive(project)}
              >
                Powiększ ↗
              </button>
              <p className="tech-label mt-4">
                {project.category} — {project.material}
              </p>
              <h2 className="mt-2 text-2xl font-bold">{project.title}</h2>
              <p className="mt-2 text-sm leading-6 text-muted">{project.description}</p>
            </article>
          ))}
        </div>
      )}

      {visible < filtered.length ? (
        <div className="mt-10 text-center">
          <button
            type="button"
            className="border border-line px-5 py-3 text-sm"
            onClick={() => setVisible((count) => count + 4)}
          >
            Pokaż więcej
          </button>
        </div>
      ) : null}

      {active ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/80 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
        >
          <div className="w-full max-w-4xl bg-paper p-4">
            <BeforeAfterSlider
              beforeSrc={active.beforeImage}
              afterSrc={active.afterImage}
              alt={active.imageAlt}
            />
            <button
              type="button"
              className="mt-4 text-sm underline"
              onClick={() => setActive(null)}
            >
              Zamknij
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
