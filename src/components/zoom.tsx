"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { GalleryImage } from "@/data/project-media";

/** A gallery image that opens at full size. */
export function Zoom({ image, sizes }: { image: GalleryImage; sizes: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const tall = image.height > image.width * 3;
  return (
    <figure className="shot" data-tall={tall}>
      <button
        type="button"
        aria-label={`View ${image.title} at full size`}
        onClick={() => { setOpen(true); dialog.current?.showModal(); }}
      >
        <Image src={image.src} alt={image.alt ?? image.title} width={image.width} height={image.height} sizes={sizes} />
      </button>
      <figcaption>{image.title}</figcaption>
      <dialog ref={dialog} className="zoom" aria-label={image.title} onClose={() => setOpen(false)} onClick={() => dialog.current?.close()}>
        <button type="button" className="zoom-close">Close</button>
        {open && (
          // The original file, so small interface text stays readable.
          // eslint-disable-next-line @next/next/no-img-element
          <img src={image.src} alt={image.alt ?? image.title} width={image.width} height={image.height} data-tall={tall} />
        )}
      </dialog>
    </figure>
  );
}
