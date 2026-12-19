import Link from "next/link";
import { ArrowUpRight, Code2, PenTool } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { RecruiterLinks } from "@/components/recruiter-links";
import { siteConfig } from "@/data/siteConfig";
import { AsciiWaves } from "./ascii-waves";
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

export default function Home() {
  return (
    <main className={styles.entry}>
      <div className={styles.frame}>
        <header className="flex min-h-16 items-center justify-between gap-3 border-b border-[var(--entry-line)] bg-[var(--entry-surface)] px-4 font-mono text-xs sm:px-7">
          <span className="font-semibold">{siteConfig.name}</span>
          <div className="flex items-center gap-4 text-[var(--entry-muted)]">
            <span>BITS Pilani</span>
            <ThemeToggle className="!text-[var(--entry-muted)] hover:!text-[var(--entry-text)]" />
          </div>
        </header>

        <section className="px-5 pt-[clamp(3.2rem,10vh,6.3rem)] pb-24 text-center sm:px-10" aria-labelledby="portfolio-title">
          <h1 id="portfolio-title" className={styles.title}><span>Engineering</span> &amp; <span>interface design</span></h1>
          <p className={styles.summary}>Hi, I’m Raiyyan. I study at BITS Pilani. I work on compilers and Kubernetes, and I design apps for our college fests.</p>
          <nav aria-label="Portfolio paths" className={styles.choices}>
            {portfolios.map(({ title, href, description, icon: Icon }) => (
              <Link key={href} href={href} className={styles.choice}>
                <Icon className="mt-0.5 shrink-0" size={20} aria-hidden="true" />
                <span className="grid gap-1">
                  <span className="font-semibold">{title}</span>
                  <span className="text-sm leading-snug text-[var(--entry-muted)]">{description}</span>
                </span>
                <ArrowUpRight className={styles.arrow} size={17} aria-hidden="true" />
              </Link>
            ))}
          </nav>
          <div className={styles.actions}><RecruiterLinks /></div>
        </section>
      </div>
      <AsciiWaves />
    </main>
  );
}
