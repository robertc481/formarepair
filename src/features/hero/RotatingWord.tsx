"use client";

import { useEffect, useMemo, useState } from "react";
import { hero } from "@/content/hero";

export function RotatingWord() {
  const words = hero.rotatingWords;
  const longest = useMemo(
    () => words.reduce((current, word) => (word.length > current.length ? word : current)),
    [words],
  );
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (paused || reducedMotion) {
      return;
    }

    const timer = window.setInterval(() => {
      if (document.hidden) {
        return;
      }
      setIndex((current) => (current + 1) % words.length);
    }, hero.intervalMs);

    return () => window.clearInterval(timer);
  }, [paused, reducedMotion, words.length]);

  return (
    <div className="relative">
      <span className="invisible block text-[clamp(3.4rem,9vw,7.2rem)] font-bold tracking-[-0.05em]">
        {longest}
      </span>
      <span
        className="absolute inset-0 overflow-hidden text-[clamp(3.4rem,9vw,7.2rem)] font-bold tracking-[-0.05em] text-copper"
        aria-hidden="true"
      >
        <span
          key={words[index]}
          className="block animate-[hero-word_450ms_var(--ease)]"
        >
          {words[index]}
        </span>
      </span>
      <span className="sr-only">{words[0]}</span>
      <button
        type="button"
        className="sr-only"
        onClick={() => setPaused((value) => !value)}
      >
        {paused || reducedMotion ? "Wznów zmianę słów" : "Zatrzymaj zmianę słów"}
      </button>
    </div>
  );
}
