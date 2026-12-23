"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";
import type { GalleryImage } from "@/data/project-media";

/** Two versions of one screen. Drag, or use the arrow keys, to wipe between them. */
export function Compare({ before, after, name }: { before: GalleryImage; after: GalleryImage; name: string }) {
  const [cut, setCut] = useState(50);
  return (
    <figure className="compare">
      <div className="compare-stage" style={{ "--cut": `${cut}%` } as CSSProperties}>
        <Image src={after.src} alt={after.title} fill sizes="(min-width: 1240px) 1200px, 94vw" />
        <div className="compare-before">
          <Image src={before.src} alt={before.title} fill sizes="(min-width: 1240px) 1200px, 94vw" />
        </div>
        <span className="compare-line" aria-hidden="true" />
        <input
          type="range" min={0} max={100} value={cut}
          onChange={(event) => setCut(Number(event.target.value))}
          aria-label={`Compare the old and new ${name}`}
          aria-valuetext={`${cut}% original, ${100 - cut}% redesign`}
        />
      </div>
      <figcaption><span>Original</span><span>Redesign</span></figcaption>
    </figure>
  );
}
