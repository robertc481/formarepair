"use client";

export function BackToTop() {
  return (
    <button
      type="button"
      className="self-start text-xs tracking-[0.14em] text-copper uppercase"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      Powrót na górę ↑
    </button>
  );
}
