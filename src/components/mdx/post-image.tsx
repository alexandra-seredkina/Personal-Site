"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { type KeyboardEvent, type MouseEvent, type ReactNode, useRef } from "react";
import { cn } from "@/lib/cn";

type PostImageProps = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  inGrid?: boolean;
};

export function PostImage({
  src,
  alt,
  width = 1600,
  height = 900,
  inGrid = false,
}: PostImageProps) {
  const t = useTranslations("Projects");
  const dialogRef = useRef<HTMLDialogElement>(null);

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

  const handleKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key === "Escape") {
      closeModal();
    }
  };

  return (
    <figure className={cn("not-prose", inGrid ? "my-0" : "my-8")}>
      <button
        type="button"
        onClick={openModal}
        className="group/img relative block w-full cursor-zoom-in overflow-hidden rounded-2xl border border-line bg-surface text-left shadow-xl shadow-black/30 transition hover:border-accent/50"
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes={inGrid ? "(min-width: 640px) 360px, 100vw" : "(min-width: 768px) 720px, 100vw"}
          className="h-auto w-full transition duration-300 motion-safe:group-hover/img:scale-[1.015]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-2.5 bottom-2.5 grid size-8 place-items-center rounded-lg border border-line bg-elevated/90 text-fg opacity-80 shadow-md transition group-hover/img:border-accent/60 group-hover/img:opacity-100"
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

      <dialog
        ref={dialogRef}
        aria-label={alt}
        onClick={handleBackdropClick}
        onKeyDown={handleKeyDown}
        className="m-auto max-h-[92dvh] w-[min(95vw,76rem)] overflow-hidden rounded-2xl border border-line bg-surface p-0 text-fg shadow-2xl backdrop:bg-black/85 backdrop:backdrop-blur-sm"
      >
        <div className="flex items-center justify-between gap-3 border-b border-line bg-elevated px-4 py-3">
          <p className="line-clamp-1 text-xs text-muted">{alt}</p>
          <button
            type="button"
            onClick={closeModal}
            aria-label={t("close")}
            className="grid size-8 shrink-0 cursor-pointer place-items-center rounded-lg border border-line bg-surface text-fg transition hover:border-accent/60 hover:bg-white/10"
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

        <div className="flex max-h-[calc(92dvh-4.5rem)] items-center justify-center overflow-auto bg-bg p-2 sm:p-4">
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            sizes="95vw"
            className="max-h-[calc(92dvh-6.5rem)] w-auto max-w-full rounded-lg object-contain"
          />
        </div>
      </dialog>
    </figure>
  );
}

export function ImageGrid({ children }: { children: ReactNode }) {
  return <div className="not-prose my-8 grid grid-cols-1 gap-4 sm:grid-cols-2">{children}</div>;
}
