"use client";

import { useRef, useState, type ReactNode } from "react";

/** Keyboard- and screen-reader-accessible lightbox built on the native <dialog> element. */
export function Lightbox({ children, large, alt, caption }: { children: ReactNode; large: ReactNode; alt: string; caption: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  // The large image is only mounted once someone asks for it, so it costs nothing until then.
  const [opened, setOpened] = useState(false);
  return (
    <>
      <button type="button" onClick={() => { setOpened(true); ref.current?.showModal(); }} className="group block h-full w-full cursor-zoom-in text-left">
        {children}
        <span className="sr-only">View larger: {alt}</span>
      </button>
      <dialog
        ref={ref}
        className="lightbox"
        aria-label={alt}
        onClick={(e) => {
          if (e.target === e.currentTarget) ref.current?.close();
        }}
      >
        <div className="flex h-full flex-col">
          <div className="flex justify-end p-3">
            <button type="button" autoFocus onClick={() => ref.current?.close()} className="inline-flex min-h-11 items-center gap-2 px-4 text-sm font-semibold">
              Close <span aria-hidden="true">✕</span>
            </button>
          </div>
          <div className="flex min-h-0 flex-1 items-center justify-center px-4 [&_img]:max-h-[78dvh] [&_img]:w-auto [&_img]:max-w-full [&_img]:object-contain">{opened ? large : null}</div>
          <p className="px-6 py-5 text-center text-sm text-[#b5b9b1]">{opened ? caption : null}</p>
        </div>
      </dialog>
    </>
  );
}
