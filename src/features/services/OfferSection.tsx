"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { cooperationModels, durations, type DurationId } from "@/content/services";
import { emitServiceSelection } from "@/lib/inquiry/events";

export function OfferSection() {
  const [durationId, setDurationId] = useState<DurationId>("2h");
  const duration = durations.find((item) => item.id === durationId) ?? durations[0];
  const individual = cooperationModels[0];
  const time = cooperationModels[1];
  const retainer = cooperationModels[2];

  const goToForm = (modelId: "individual" | "time" | "retainer") => {
    emitServiceSelection({
      modelId,
      durationId: modelId === "time" ? durationId : undefined,
    });
    document.getElementById("kontakt")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="oferta" className="bg-ink py-20 text-white">
      <div className="container-forma">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="tech-label">02 / Oferta</p>
            <h2 className="display mt-3 max-w-xl text-4xl md:text-6xl">
              Dopasuj zakres współpracy.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-white/60">
            Od pojedynczej naprawy po stałą obsługę serwisową.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          <article className="flex flex-col border border-line-dark bg-ink-raised p-6 md:p-8">
            <div className="flex items-center justify-between text-[11px] tracking-[0.16em] uppercase">
              <span className="text-copper">{individual.index}</span>
              <span className="text-white/45">{individual.kicker}</span>
            </div>
            <h3 className="mt-8 text-3xl font-bold">{individual.title}</h3>
            <p className="mt-4 text-sm leading-6 text-white/65">{individual.description}</p>
            <p className="mt-auto pt-10 text-[11px] tracking-[0.16em] text-white/40 uppercase">
              {individual.footnote}
            </p>
            <Button
              variant="dark"
              className="mt-4 w-full"
              showArrow
              onClick={() => goToForm("individual")}
            >
              {individual.cta}
            </Button>
          </article>

          <article className="flex flex-col border border-line-dark bg-ink-raised p-6 md:p-8">
            <div className="flex items-center justify-between text-[11px] tracking-[0.16em] uppercase">
              <span className="text-copper">{time.index}</span>
              <span className="text-white/45">{time.kicker}</span>
            </div>
            <h3 className="mt-8 text-3xl font-bold">{time.title}</h3>
            <p className="mt-4 text-sm leading-6 text-white/65">{time.description}</p>
            <div
              className="mt-6 grid grid-cols-2 border border-line-dark md:grid-cols-4"
              role="radiogroup"
              aria-label="Czas pracy specjalisty"
            >
              {durations.map((item) => {
                const selected = item.id === durationId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    className={`min-h-12 px-3 text-sm ${
                      selected ? "bg-copper text-ink" : "bg-transparent text-white/75"
                    }`}
                    onClick={() => setDurationId(item.id)}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
            <p className="mt-4 text-sm text-white/75">{duration.description}</p>
            <Button className="mt-8 w-full" onClick={() => goToForm("time")}>
              {time.cta}
            </Button>
          </article>
        </div>

        <article className="mt-5 grid gap-6 border border-line-dark bg-ink-raised p-6 md:grid-cols-[1.3fr_0.8fr_auto] md:items-center md:p-8">
          <div>
            <p className="tech-label">{retainer.index}</p>
            <h3 className="mt-4 text-3xl font-bold">{retainer.title}</h3>
            <p className="mt-4 max-w-xl text-sm leading-6 text-white/65">{retainer.description}</p>
          </div>
          <div>
            <p className="text-5xl font-bold text-copper">24 h</p>
            <p className="mt-2 text-sm leading-6 text-white/65">{retainer.arrival}</p>
          </div>
          <Button variant="dark" onClick={() => goToForm("retainer")}>
            {retainer.cta}
          </Button>
        </article>
      </div>
    </section>
  );
}
