"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/cn";

export type GalleryScreen = {
  id: string;
  src: string;
  width: number;
  height: number;
  label: string;
  alt: string;
};

type Props = {
  screens: readonly GalleryScreen[];
  groupLabel: string;
};

export function ProjectGallery({ screens, groupLabel }: Props) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = screens[activeIndex] ?? screens[0];
  if (!current) return null;

  return (
    <div className="min-w-0 overflow-hidden rounded-xl border border-line bg-elevated shadow-xl shadow-black/30">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-elevated px-3 py-2">
        <div aria-hidden="true" className="hidden items-center gap-1.5 sm:flex">
          <span className="size-2.5 rounded-full bg-accent/70" />
          <span className="size-2.5 rounded-full bg-white/20" />
          <span className="size-2.5 rounded-full bg-ok/60" />
        </div>
        <fieldset className="flex flex-wrap items-center gap-1.5">
          <legend className="sr-only">{groupLabel}</legend>
          {screens.map((screen, index) => {
            const active = index === activeIndex;
            return (
              <button
                key={screen.id}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveIndex(index)}
                className={cn(
                  "cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition",
                  active ? "bg-accent-strong text-white" : "bg-surface text-fg hover:bg-white/10",
                )}
              >
                {screen.label}
              </button>
            );
          })}
        </fieldset>
      </div>

      <div className="relative bg-bg">
        <Image
          key={current.id}
          src={current.src}
          alt={current.alt}
          width={current.width}
          height={current.height}
          sizes="(min-width: 1024px) 640px, 100vw"
          className="block h-auto w-full"
        />
      </div>
    </div>
  );
}
