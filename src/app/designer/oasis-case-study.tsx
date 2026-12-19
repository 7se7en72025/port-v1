import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { PortfolioSection } from "@/components/portfolio-frame";
import { AppReleaseLink } from "./app-release-link";
import type { AppRelease } from "./design-projects";
import { oasisBoards, oasisFile, oasisScreenGroups, oasisWorkflow } from "./oasis-content";
import styles from "./design-portfolio.module.css";

const home = oasisScreenGroups[0].screens[1];
const foodSteps = ["Choose a stall", "Open the menu", "Check the cart", "Track the order"];

export function OasisCaseStudy({ release }: { release?: AppRelease }) {
  return (
    <>
      <header className={styles.oasisCover}>
        <div className={styles.coverCopy}>
          <h1>Oasis 2025 app</h1>
          <p>I co-designed the app for Oasis, our cultural fest at BITS Pilani. Students used it to check event timings, order food and split bills with friends.</p>
          {release && <AppReleaseLink release={release} />}
          <div className={styles.actions}>
            <a href="#workflow">How we made it <ArrowDown size={15} aria-hidden="true" /></a>
            <a href="#screens">Final screens <ArrowDown size={15} aria-hidden="true" /></a>
          </div>
        </div>
        <figure className={styles.coverArt}>
          <Image src={home.src} alt={home.alt} width={home.width} height={home.height} sizes="(max-width: 40rem) 50vw, 240px" preload />
        </figure>
      </header>

      <PortfolioSection id="workflow" title="How we designed the home screen">
        <ol className={styles.caseSteps} role="list">
          {oasisWorkflow.map((step) => {
            const board = oasisBoards.find(({ stage }) => stage === step.id);
            return (
              <li key={step.id} id={step.id === "final" ? "handoff" : step.id}>
                <div className={styles.stepCopy}>
                  <h3>{step.name}</h3>
                  <p>{step.description}</p>
                </div>
                {step.id === "plan" && (
                  <ol className={styles.foodFlow} aria-label="Food order steps">
                    {foodSteps.map((label) => <li key={label}>{label}</li>)}
                  </ol>
                )}
                {board && (
                  <figure className={styles.processFigure}>
                    <a href={board.src} target="_blank" rel="noreferrer" aria-label={"Open " + board.title + " at full size"}>
                      <Image src={board.src} alt={board.alt} width={board.width} height={board.height} sizes="(max-width: 48rem) 92vw, 760px" quality={90} />
                    </a>
                    <figcaption>
                      {board.title}
                      <a href={board.figma} target="_blank" rel="noreferrer">Open in Figma <ArrowUpRight size={14} aria-hidden="true" /></a>
                    </figcaption>
                  </figure>
                )}
              </li>
            );
          })}
        </ol>
      </PortfolioSection>

      <PortfolioSection id="screens" title="Final app screens">
        <div className={styles.finalScreens}>
          {oasisScreenGroups.map((group) => (
            <section key={group.title} className={styles.galleryGroup} aria-label={group.title}>
              <h3>{group.title}</h3>
              <p>{group.description}</p>
              <div className={styles.screenGrid} data-columns={group.screens.length}>
                {group.screens.map((screen) => (
                  <figure key={screen.name}>
                    <a href={screen.src} target="_blank" rel="noreferrer" aria-label={"Open " + screen.title + " at full size"}>
                      <Image src={screen.src} alt={screen.alt} width={screen.width} height={screen.height} sizes="(max-width: 26rem) 42vw, (max-width: 45rem) 39vw, 215px" />
                    </a>
                    <figcaption>
                      <strong>{screen.title}</strong>
                      <p>{screen.note}</p>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>
          ))}
        </div>
      </PortfolioSection>

      <div className={styles.caseFooter}>
        <a href={oasisFile + "?node-id=2229-1147"} target="_blank" rel="noreferrer">
          Open the final app designs <ArrowUpRight size={15} aria-hidden="true" />
        </a>
        <Link href="/designer#work">All design work</Link>
      </div>
    </>
  );
}

