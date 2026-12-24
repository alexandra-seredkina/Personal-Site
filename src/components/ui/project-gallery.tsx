"use client";

import Image from "next/image";
import { type KeyboardEvent, type MouseEvent, useRef, useState } from "react";
import { cn } from "@/lib/cn";

export type GalleryScreen = {
  id: string;
  src: string;
  width: number;
  height: number;
  label: string;
  alt: string;
  videoHref?: string;
};

type Props = {
  projectTitle: string;
  screens: readonly GalleryScreen[];
  groupLabel: string;
  zoomLabel: string;
  closeLabel: string;
};

export function ProjectGallery({
  projectTitle,
  screens,
  groupLabel,
  zoomLabel,
  closeLabel,
}: Props) {
  const [activeIndex, setActiveIndex] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const current = screens[activeIndex] ?? screens[0];
  if (!current) return null;

  const openModal = () => {
    dialogRef.current?.showModal();
  };

  const closeModal = () => {
    dialogRef.current?.close();
  };

  const handleBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) {
      closeModal();
    }
  };

  const handleDialogKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % screens.length);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      setActiveIndex((prev) => (prev - 1 + screens.length) % screens.length);
    }
  };

  return (
    <>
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

        {current.videoHref ? (
          <a
            href={current.videoHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={current.alt}
            className="group/shot relative block aspect-16/10 w-full cursor-pointer overflow-hidden bg-bg text-left"
          >
            <Image
              key={current.id}
              src={current.src}
              alt=""
              width={current.width}
              height={current.height}
              unoptimized={current.src.endsWith(".gif")}
              sizes="(min-width: 1024px) 520px, 100vw"
              className="size-full object-cover object-center transition duration-300 motion-safe:group-hover/shot:scale-[1.03]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 grid place-items-center bg-black/20 transition group-hover/shot:bg-black/10"
            >
              <span className="grid size-14 place-items-center rounded-full border border-white/25 bg-accent-strong/95 text-white shadow-xl shadow-black/50 transition duration-200 group-hover/shot:scale-110">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="ml-0.5 size-6"
                >
                  <path d="M8 5.14v14l11-7-11-7z" />
                </svg>
              </span>
            </span>
          </a>
        ) : (
          <button
            type="button"
            onClick={openModal}
            aria-label={`${zoomLabel}: ${current.alt}`}
            className="group/shot relative block aspect-16/10 w-full cursor-zoom-in overflow-hidden bg-bg text-left"
          >
            <Image
              key={current.id}
              src={current.src}
              alt=""
              width={current.width}
              height={current.height}
              unoptimized={current.src.endsWith(".gif")}
              sizes="(min-width: 1024px) 520px, 100vw"
              className="size-full object-cover object-top transition duration-300 motion-safe:group-hover/shot:scale-[1.02]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-2.5 bottom-2.5 grid size-8 place-items-center rounded-lg border border-line bg-elevated text-fg opacity-85 shadow-md transition group-hover/shot:border-accent/60 group-hover/shot:opacity-100"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="size-4"
              >
                <path
                  d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </button>
        )}
      </div>

      <dialog
        ref={dialogRef}
        aria-label={`${projectTitle} — ${current.label}`}
        onClick={handleBackdropClick}
        onKeyDown={handleDialogKeyDown}
        className="m-auto max-h-[92dvh] w-[min(95vw,76rem)] overflow-hidden rounded-2xl border border-line bg-surface p-0 text-fg shadow-2xl backdrop:bg-black/85 backdrop:backdrop-blur-sm"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-elevated px-4 py-3">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-display text-sm font-semibold">{projectTitle}</span>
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
                      active
                        ? "bg-accent-strong text-white"
                        : "bg-surface text-fg hover:bg-white/10",
                    )}
                  >
                    {screen.label}
                  </button>
                );
              })}
            </fieldset>
          </div>

          <button
            type="button"
            onClick={closeModal}
            aria-label={closeLabel}
            className="grid size-8 cursor-pointer place-items-center rounded-lg border border-line bg-surface text-fg transition hover:border-accent/60 hover:bg-white/10"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="size-4"
            >
              <path d="M18 6 6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        <div className="flex max-h-[calc(92dvh-7rem)] items-center justify-center overflow-auto bg-bg p-2 sm:p-4">
          <Image
            key={`modal-${current.id}`}
            src={current.src}
            alt={current.alt}
            width={current.width}
            height={current.height}
            unoptimized={current.src.endsWith(".gif")}
            sizes="95vw"
            className="max-h-[calc(92dvh-9rem)] w-auto max-w-full rounded-lg object-contain"
          />
        </div>

        <p className="border-t border-line bg-elevated px-4 py-2.5 text-xs text-muted">
          {current.alt}
        </p>
      </dialog>
    </>
  );
}
