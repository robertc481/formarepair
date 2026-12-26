import { Button } from "@/components/ui/Button";
import { hero } from "@/content/hero";
import { RotatingWord } from "@/features/hero/RotatingWord";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <div
        className="absolute inset-0 opacity-80"
        style={{
          background:
            "radial-gradient(circle at 78% 42%, rgba(255,255,255,0.16), transparent 28%), linear-gradient(90deg, #111 0%, #141414 48%, #1b1b1b 100%)",
        }}
      />
      <div className="container-forma relative flex min-h-[calc(100svh-72px)] flex-col justify-end pb-10 pt-24">
        <p className="tech-label">{hero.eyebrow}</p>
        <div className="mt-5 max-w-4xl">
          <h1>
            <span className="display block text-[clamp(3.4rem,9vw,7.2rem)]">
              {hero.permanentWord}
            </span>
            <span className="sr-only">{hero.rotatingWords[0]}</span>
          </h1>
          <RotatingWord />
        </div>
        <p className="mt-6 max-w-md text-base leading-7 text-white/70">{hero.description}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button href="/#kontakt">{hero.primaryCta}</Button>
          <Button href="/#realizacje" variant="ghost" showArrow={false}>
            {hero.secondaryCta} ↓
          </Button>
        </div>
        <div className="mt-16 flex items-center justify-between border-t border-white/10 pt-5 text-[11px] tracking-[0.18em] text-white/55 uppercase">
          <span>{hero.location}</span>
          <a href="#realizacje">{hero.scrollHint} ↓</a>
        </div>
      </div>
    </section>
  );
}
