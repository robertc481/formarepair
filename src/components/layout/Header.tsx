"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { company } from "@/content/company";
import { navigation } from "@/content/navigation";
import { Button } from "@/components/ui/Button";

export function Header() {
  const [open, setOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    if (!open) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-ink/95 text-white backdrop-blur">
      <div className="container-forma flex h-[72px] items-center justify-between gap-6">
        <Link href="/" className="flex items-baseline gap-2" onClick={() => setOpen(false)}>
          <span className="text-xl font-extrabold tracking-tight">{company.name}</span>
          <span className="text-[10px] font-semibold tracking-[0.18em] text-white/55 uppercase">
            {company.descriptor}
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Główna nawigacja">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm text-white/80 hover:text-white">
              {item.label}
            </Link>
          ))}
          <Button href="/#kontakt" className="min-h-10 px-4 text-sm">
            Wyceń naprawę
          </Button>
        </nav>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center border border-white/15 md:hidden"
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "Zamknij menu" : "Otwórz menu"}</span>
          <span aria-hidden="true" className="flex flex-col gap-1.5">
            <span className="block h-px w-5 bg-white" />
            <span className="block h-px w-5 bg-white" />
            <span className="block h-px w-5 bg-white" />
          </span>
        </button>
      </div>

      {open ? (
        <div id={menuId} className="border-t border-white/10 bg-ink md:hidden">
          <nav className="container-forma flex flex-col gap-4 py-6" aria-label="Menu mobilne">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-lg"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Button href="/#kontakt" onClick={() => setOpen(false)}>
              Wyceń naprawę
            </Button>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
