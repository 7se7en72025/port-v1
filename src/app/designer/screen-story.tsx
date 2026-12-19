import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { DesignProject, DesignScreen } from "./design-projects";
import styles from "./showcase.module.css";

export function ScreenStory({
  project,
  screen,
  caseHref,
}: {
  project: DesignProject;
  screen: DesignScreen;
  caseHref?: string;
}) {
  const wide = screen.width > screen.height;

  return (
    <article className={styles.screenStory} data-format={wide ? "wide" : "tall"}>
      <header className={styles.storyHeader}>
        <h3>{screen.decisionTitle}</h3>
      </header>

      <div className={styles.storySpread}>
        <figure className={styles.storyFigure}>
          <a
            className={styles.storyImage}
            href={screen.src}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`See the full design for ${project.title}, ${screen.title}`}
          >
            <Image
              src={screen.src}
              alt={screen.alt}
              width={screen.width}
              height={screen.height}
              sizes={wide ? "(max-width: 47rem) 94vw, (max-width: 79rem) 40vw, 60vw" : "250px"}
            />
          </a>
          <figcaption>{screen.title}</figcaption>
        </figure>

        <div className={styles.storyCopy}>
          <p>{screen.decision}</p>
          {caseHref && (
            <Link className={styles.textLink} href={caseHref}>
              {project.title} case study <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
