import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { PortfolioSection } from "@/components/portfolio-frame";
import { RecruiterLinks } from "@/components/recruiter-links";
import { designProjects } from "./design-projects";
import { oasisBoards, oasisWorkflow } from "./oasis-content";
import { WorkIndex } from "./work-index";
import styles from "./design-portfolio.module.css";

export const metadata: Metadata = {
  title: "Design Portfolio | NSA Raiyyan",
  description: "I design apps, websites and posters at BITS Pilani. Here’s how we designed the Oasis app, from the first drafts to the final screens.",
};

export default function DesignerPage() {
  return (
    <>
      <nav className={styles.pageLinks} aria-label="Portfolio paths">
        <Link href="/">← Portfolio home</Link>
        <Link href="/developer">Developer portfolio <ArrowUpRight size={14} aria-hidden="true" /></Link>
      </nav>

      <section className={styles.intro} aria-labelledby="design-title">
        <h1 id="design-title">Apps and websites for <span>campus life</span></h1>
        <p>I’m Raiyyan. At BITS Pilani, I’ve worked on the apps we use during Oasis and APOGEE, the portal where we check our mess bills and the posters you see around campus.</p>
        <div className={styles.actions}>
          <a href="#work">Projects <ArrowDown size={15} aria-hidden="true" /></a>
          <a href="#workflow">Designing Oasis <ArrowDown size={15} aria-hidden="true" /></a>
        </div>
      </section>

      <PortfolioSection id="work" title="Selected work">
        <WorkIndex projects={designProjects} />
      </PortfolioSection>

      <PortfolioSection id="workflow" title="How we designed the Oasis home screen">
        <p className={styles.lead}>We tried eight layouts. The tricky bit was fitting a large artist poster on the home screen while keeping the food menu and wallet easy to find.</p>
        <ol className={styles.workflowList} role="list">
          {oasisWorkflow.map((step) => (
            <li key={step.id}>
              <h3>{step.name}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>

        <div className={styles.boardStrip}>
          {oasisBoards.map((board) => (
            <Link href={"/designer/oasis-app#" + board.stage} key={board.stage}>
              <Image src={board.src} alt={board.alt} width={board.width} height={board.height} sizes="(max-width: 38rem) 43vw, 215px" />
              <span>{board.title} <ArrowUpRight size={14} aria-hidden="true" /></span>
            </Link>
          ))}
        </div>
        <Link className={styles.textLink} href="/designer/oasis-app">
          Oasis drafts and final screens <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
      </PortfolioSection>

      <PortfolioSection id="contact" title="Contact">
        <RecruiterLinks />
      </PortfolioSection>
    </>
  );
}
