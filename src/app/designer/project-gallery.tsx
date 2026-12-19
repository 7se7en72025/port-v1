import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PortfolioSection } from "@/components/portfolio-frame";
import type { GallerySection } from "./project-media";
import styles from "./design-portfolio.module.css";

export function ProjectGallery({ sections }: { sections: GallerySection[] }) {
  return (
    <PortfolioSection id="project-gallery" title="All the designs">
      <div className={styles.gallerySections}>
        {sections.map(({ title, layout, images }) => (
          <section key={title} className={styles.gallerySection} aria-label={title}>
            <h3>{title}</h3>
            <div className={styles.archiveGrid} data-layout={layout}>
              {images.map((image) => (
                <figure key={image.src} className={styles.archiveFigure}>
                  <a
                    href={image.src}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={"Open " + image.title + " at full size"}
                    className={styles.archivePreview}
                    data-long={image.height / image.width > 2.6 || undefined}
                  >
                    <Image
                      src={image.src}
                      alt={image.alt ?? image.title}
                      width={image.width}
                      height={image.height}
                      sizes={layout === "phones" || layout === "prints"
                        ? "(max-width: 39rem) 43vw, 215px"
                        : "(max-width: 39rem) 92vw, 440px"}
                    />
                  </a>
                  <figcaption>{image.title}<ArrowUpRight size={14} aria-hidden="true" /></figcaption>
                </figure>
              ))}
            </div>
          </section>
        ))}
      </div>
    </PortfolioSection>
  );
}
