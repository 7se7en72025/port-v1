import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { DesignProject } from "./design-projects";
import { oasisScreenGroups } from "./oasis-content";
import { projectMedia } from "./project-media";
import { ProjectVisual } from "./project-visual";
import styles from "./design-portfolio.module.css";

const oasisCover = [
  oasisScreenGroups[0].screens[1],
  oasisScreenGroups[2].screens[1],
  oasisScreenGroups[1].screens[3],
];

export function WorkIndex({ projects }: { projects: DesignProject[] }) {
  return (
    <ul className={styles.projects}>
      {projects.map((project) => {
        const featured = project.slug === "oasis-app";
        const media = projectMedia[project.slug];

        return (
          <li key={project.slug} className={featured ? styles.featured : styles.project}>
            <Link href={"/designer/" + project.slug}>
              <ProjectVisual
                images={featured ? oasisCover : media?.cover ?? project.screens.slice(0, 1)}
                layout={featured ? "app" : media?.layout ?? "wide"}
                tone={project.tone}
                featured={featured}
              />
              <div className={styles.projectCopy}>
                <h3>{project.title} <ArrowUpRight size={18} aria-hidden="true" /></h3>
                <p>{project.description}</p>
                {project.release && (
                  <p className={styles.projectReach}>{project.release.downloadCount} downloads on Google Play</p>
                )}
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

