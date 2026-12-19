import type { ReactNode } from "react";
import Link from "next/link";
import { CurrentTime } from "@/components/CurrentTime";
import { InteractiveBanner } from "@/components/InteractiveBanner";
import { RightNavbar } from "@/components/RightNavbar";
import { CommandMenu } from "@/components/command-menu";
import { ThemeToggle } from "@/components/theme-toggle";
import { siteConfig } from "@/data/siteConfig";
import styles from "./portfolio-frame.module.css";

type IndexLink = { name: string; href: string };

export function PortfolioFrame({
  path,
  label,
  mark,
  index,
  children,
}: {
  path: string;
  label: string;
  mark: ReactNode;
  index: readonly IndexLink[];
  children: ReactNode;
}) {
  return (
    <div className={styles.page} data-path={path}>
      <InteractiveBanner />
      <div className={styles.clock}><CurrentTime /></div>
      <RightNavbar path={path} links={index} />

      <div className={styles.headerBand}>
        <header className={`${styles.shell} ${styles.header}`}>
          <Link href={path} className={styles.identity} aria-label={`${siteConfig.name}, ${label} portfolio`}>
            <span className={styles.profileMark} aria-hidden="true">
              <span className={styles.profileIcon}>{mark}</span>
            </span>
            <span className={styles.identityCopy}>
              <span className={styles.wordmark}>{siteConfig.name}</span>
              <span className={styles.profileRole}>{label} at BITS Pilani</span>
            </span>
          </Link>
          <div className={styles.controls}>
            <CommandMenu />
            <ThemeToggle className="dark:text-zinc-400 hover:dark:text-zinc-300" />
          </div>
        </header>
      </div>

      <main className={styles.shell}>{children}</main>
    </div>
  );
}

export function PortfolioSection({
  id,
  title,
  detail,
  children,
}: {
  id: string;
  title: string;
  detail?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={styles.section} aria-labelledby={`${id}-title`}>
      <div className={styles.sectionHeading}>
        <h2 id={`${id}-title`}>{title}</h2>
        {detail && <p>{detail}</p>}
      </div>
      {children}
    </section>
  );
}
