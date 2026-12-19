import Link from "next/link";
import { ArrowUpRight, Code2, PenTool } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { RecruiterLinks } from "@/components/recruiter-links";
import { siteConfig } from "@/data/siteConfig";
import styles from "./portfolio-entry.module.css";

const portfolios = [
  {
    title: "Developer",
    href: "/developer",
    description: "Bugs I’ve fixed in LLVM and Kyverno, my compiler and our mess app.",
    icon: Code2,
  },
  {
    title: "Designer",
    href: "/designer",
    description: "Apps, websites and posters for Oasis, APOGEE and other campus teams.",
    icon: PenTool,
  },
];

const asciiPattern = [
  "            .   .   .   .   .",
  "        .   .   :   .   +   .",
  "    .   .   :   .   .   .   :",
  "    .   +   .   .   :   .   .",
  ".   .   .   .   +   .   :   .",
  ".   .   :   .   .   .   .   +",
  "    .   .   .   :   .   .   .",
  "        .   .   .   .   .",
].join("\n");

export default function Home() {
  return (
    <main className={styles.entry} data-portfolio-home>
      <pre className={styles.asciiBackground} aria-hidden="true">{asciiPattern}</pre>
      <div className={styles.frame}>
        <header className={styles.header}>
          <span className={styles.wordmark}>{siteConfig.name}</span>
          <div className="flex items-center gap-4 text-[var(--entry-muted)]">
            <span>BITS Pilani</span>
            <ThemeToggle className="!size-10 !rounded-full !border !border-[var(--entry-line)] !text-[var(--entry-text)]" />
          </div>
        </header>

        <section className={styles.content} aria-labelledby="portfolio-title">
          <h1 id="portfolio-title" className={styles.title}>
            Engineering
            <span>&amp; interface design</span>
          </h1>
          <p className={styles.summary}>Hi, I’m Raiyyan. I study at BITS Pilani. I work on compilers and Kubernetes, and I design apps for our college fests.</p>
          <nav aria-label="Portfolio paths" className={styles.choices}>
            {portfolios.map(({ title, href, description, icon: Icon }) => (
              <Link key={href} href={href} className={styles.choice}>
                <Icon className={styles.icon} size={23} aria-hidden="true" />
                <span className={styles.choiceCopy}>
                  <span className={styles.choiceTitle}>{title}</span>
                  <span className={styles.choiceDescription}>{description}</span>
                </span>
                <ArrowUpRight className={styles.arrow} size={17} aria-hidden="true" />
              </Link>
            ))}
          </nav>
          <div className={styles.actions}><RecruiterLinks /></div>
        </section>
      </div>
    </main>
  );
}
