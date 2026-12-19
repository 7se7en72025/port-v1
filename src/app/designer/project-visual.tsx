import Image from "next/image";
import type { GalleryImage, ProjectMedia } from "./project-media";
import styles from "./design-portfolio.module.css";

export function ProjectVisual({
  images,
  layout,
  tone,
  featured = false,
  standalone = false,
}: {
  images: readonly GalleryImage[];
  layout: ProjectMedia["layout"];
  tone: string;
  featured?: boolean;
  standalone?: boolean;
}) {
  const stacked = layout === "app" || layout === "prints";
  const sizes = stacked
    ? "(max-width: 39rem) 31vw, " + (standalone ? "240px" : "160px")
    : "(max-width: 39rem) 92vw, " + (standalone ? "880px" : "420px");

  return (
    <div
      className={styles.projectVisual}
      data-tone={tone}
      data-layout={layout}
      data-featured={featured || undefined}
      data-standalone={standalone || undefined}
    >
      {images.map((image) => (
        <Image
          key={image.src}
          src={image.src}
          alt={standalone ? image.alt ?? image.title : ""}
          width={image.width}
          height={image.height}
          sizes={sizes}
        />
      ))}
    </div>
  );
}

