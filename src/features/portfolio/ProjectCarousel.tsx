"use client";

import useEmblaCarousel from "embla-carousel-react";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import type { PortfolioProject } from "@/types/portfolio";
import { BeforeAfterSlider } from "@/features/portfolio/BeforeAfterSlider";

export function ProjectCarousel({ projects }: { projects: PortfolioProject[] }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: false,
    watchDrag: false,
  });
  const [index, setIndex] = useState(0);
  const [slider, setSlider] = useState(50);

  const onSelect = useCallback(() => {
    if (!emblaApi) {
      return;
    }
    setIndex(emblaApi.selectedScrollSnap());
    setSlider(50);
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) {
      return;
    }
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  const project = projects[index];

  return (
    <div>
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {projects.map((item) => (
            <div key={item.id} className="min-w-0 flex-[0_0_100%]">
              <BeforeAfterSlider
                beforeSrc={item.beforeImage}
                afterSrc={item.afterImage}
                alt={item.imageAlt}
                value={item.id === project.id ? slider : 50}
                onChange={item.id === project.id ? setSlider : undefined}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-[auto_1fr_auto] md:items-end">
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center border border-line"
            onClick={() => emblaApi?.scrollPrev()}
            aria-label="Poprzednia realizacja"
          >
            ←
          </button>
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center border border-line"
            onClick={() => emblaApi?.scrollNext()}
            aria-label="Następna realizacja"
          >
            →
          </button>
          <p className="text-sm tracking-[0.16em] text-muted">
            {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
          </p>
        </div>
        <div>
          <p className="tech-label">{project.material}</p>
          <h3 className="mt-2 text-2xl font-bold tracking-tight">{project.title}</h3>
          <p className="mt-2 max-w-xl text-sm leading-6 text-muted">{project.description}</p>
        </div>
        <Link href="/realizacje" className="text-sm font-semibold underline underline-offset-4">
          Zobacz wszystkie realizacje ↗
        </Link>
      </div>
    </div>
  );
}
