import { ArrowUpRight } from "lucide-react";
import type { AppRelease } from "./design-projects";
import styles from "./design-portfolio.module.css";

export function AppReleaseLink({ release }: { release: AppRelease }) {
  return (
    <a className={styles.releaseLink} href={release.googlePlayUrl} target="_blank" rel="noreferrer">
      <strong>{release.downloadCount} downloads</strong> on Google Play
      <ArrowUpRight size={15} aria-hidden="true" />
    </a>
  );
}

