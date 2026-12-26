"use client";

import { useCallback, useId, useRef, useState } from "react";

type BeforeAfterSliderProps = {
  beforeSrc: string;
  afterSrc: string;
  alt: string;
  value?: number;
  onChange?: (value: number) => void;
};

export function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  alt,
  value,
  onChange,
}: BeforeAfterSliderProps) {
  const labelId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const [internal, setInternal] = useState(50);
  const position = value ?? internal;

  const update = useCallback(
    (next: number) => {
      const clamped = Math.min(100, Math.max(0, next));
      if (value === undefined) {
        setInternal(clamped);
      }
      onChange?.(clamped);
    },
    [onChange, value],
  );

  const positionFromClientX = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) {
      return;
    }
    update(((clientX - rect.left) / rect.width) * 100);
  };

  return (
    <div
      ref={containerRef}
      className="relative aspect-[16/10] overflow-hidden bg-placeholder select-none"
      onPointerDown={(event) => {
        event.currentTarget.setPointerCapture(event.pointerId);
        positionFromClientX(event.clientX);
      }}
      onPointerMove={(event) => {
        if (!event.currentTarget.hasPointerCapture(event.pointerId)) {
          return;
        }
        positionFromClientX(event.clientX);
      }}
      onPointerUp={(event) => {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
          event.currentTarget.releasePointerCapture(event.pointerId);
        }
      }}
      onPointerCancel={(event) => {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
          event.currentTarget.releasePointerCapture(event.pointerId);
        }
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={afterSrc}
        alt=""
        draggable={false}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={beforeSrc}
          alt=""
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>
      <span className="absolute top-3 left-3 bg-ink px-2 py-1 text-[10px] tracking-[0.16em] text-white uppercase">
        Przed
      </span>
      <span className="absolute top-3 right-3 bg-ink px-2 py-1 text-[10px] tracking-[0.16em] text-white uppercase">
        Po
      </span>
      <div
        className="absolute inset-y-0 w-px bg-white"
        style={{ left: `${position}%` }}
      />
      <button
        type="button"
        role="slider"
        aria-labelledby={labelId}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(position)}
        aria-valuetext={`${Math.round(position)}%`}
        className="absolute top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-copper bg-ink text-copper"
        style={{ left: `${position}%` }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            update(position - 5);
          }
          if (event.key === "ArrowRight") {
            event.preventDefault();
            update(position + 5);
          }
          if (event.key === "Home") {
            event.preventDefault();
            update(0);
          }
          if (event.key === "End") {
            event.preventDefault();
            update(100);
          }
        }}
      >
        <span id={labelId} className="sr-only">
          {alt}
        </span>
        <span aria-hidden="true">↔</span>
      </button>
    </div>
  );
}
