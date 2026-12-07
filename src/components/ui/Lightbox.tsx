"use client";

import { X } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import type { PublicImage } from "@/lib/files";

/** A button that opens an image uncropped in a native modal dialog (focus trap and Escape included). */
export function Lightbox({
  image,
  alt,
  closeLabel,
  triggerLabel,
  className,
  children,
}: {
  image: PublicImage;
  alt: string;
  closeLabel: string;
  /** Accessible name for triggers without visible text. */
  triggerLabel?: string;
  className: string;
  children: React.ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const close = () => dialog.current?.close();
  const { src, width, height } = image;

  return (
    <>
      <button
        type="button"
        className={className}
        aria-haspopup="dialog"
        aria-label={triggerLabel}
        onClick={() => {
          setOpen(true);
          dialog.current?.showModal();
        }}
      >
        {children}
      </button>
      <dialog
        ref={dialog}
        aria-label={alt}
        onClose={() => setOpen(false)}
        // The dialog has no padding, so a click that targets it landed on the backdrop.
        onClick={(event) => event.target === event.currentTarget && close()}
        className="m-auto max-h-[96dvh] max-w-[96vw] rounded-3xl bg-paper p-0 text-ink shadow-2xl backdrop:bg-ink/80"
      >
        {/* Mounted only while open, so the large image is not downloaded in advance. */}
        {open && (
          <div className="page-enter p-3 sm:p-4">
            <div className="mb-3 flex justify-end">
              <button
                type="button"
                autoFocus
                onClick={close}
                aria-label={closeLabel}
                className="inline-flex size-11 items-center justify-center rounded-full border border-line bg-white transition-colors hover:border-accent-deep hover:text-accent-deep"
              >
                <X aria-hidden="true" className="size-5" />
              </button>
            </div>
            <Image
              src={src}
              alt={alt}
              width={width}
              height={height}
              sizes="92vw"
              quality={90}
              className="h-auto rounded-xl border border-line"
              // Never larger than the file itself, and always whole inside the window.
              style={{ width: `min(${width}px, 88vw, calc((96dvh - 6rem) * ${width / height}))` }}
            />
          </div>
        )}
      </dialog>
    </>
  );
}
