"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";
import styles from "./designer.module.css";

type Side = { src: string; alt: string; label: string };

/** Two versions of the same screen. Drag, or use the arrow keys, to wipe between them. */
export function Compare({ before, after, ratio, name }: { before: Side; after: Side; ratio: string; name: string }) {
  const [cut, setCut] = useState(50);

  return (
    <figure className={styles.compare}>
      <div className={styles.compareStage} style={{ "--cut": `${cut}%`, aspectRatio: ratio } as CSSProperties}>
        <Image src={after.src} alt={after.alt} fill sizes="(min-width: 1400px) 1300px, 94vw" />
        <div className={styles.compareBefore}>
          <Image src={before.src} alt={before.alt} fill sizes="(min-width: 1400px) 1300px, 94vw" />
        </div>
        <span className={styles.compareLine} aria-hidden="true" />
        <input
          type="range"
          min={0}
          max={100}
          value={cut}
          onChange={(event) => setCut(Number(event.target.value))}
          aria-label={name}
          aria-valuetext={`${cut}% ${before.label.toLowerCase()}, ${100 - cut}% ${after.label.toLowerCase()}`}
        />
      </div>
      <figcaption>
        <span>{before.label}</span>
        <span>{after.label}</span>
      </figcaption>
    </figure>
  );
}
