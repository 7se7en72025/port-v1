import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Code2 } from "lucide-react";
import { PortfolioFrame, PortfolioSection } from "@/components/portfolio-frame";
import { RecruiterLinks } from "@/components/recruiter-links";
import { experiences } from "@/data/experienceData";
import { siteConfig } from "@/data/siteConfig";
import styles from "./developer.module.css";

const index = [
  { name: "Merged work", href: "#highlights" },
  { name: "Projects", href: "#shipped" },
  { name: "Case studies", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Contributions", href: "#opensource" },
  { name: "Skills", href: "#skills" },
] as const;

const mergedWork = [
  {
    label: "LLVM #250396",
    title: "Added preserve_none support to ClangIR",
    detail: "ClangIR now respects the calling convention on function definitions, direct calls and calls through function pointers.",
    href: "https://github.com/llvm/llvm-project/pull/250396",
  },
  {
    label: "LLVM #249405",
    title: "Fixed a pointer arithmetic miscompile",
    detail: "ClangIR was widening an unsigned index too early. An expression that should have advanced the pointer by one element moved it backwards.",
    href: "https://github.com/llvm/llvm-project/pull/249405",
  },
  {
    label: "Kyverno #16993",
    title: "Fixed a race that could leave replicas enforcing different policies",
    detail: "I fixed a stale cache read that could cause Kyverno to ignore an exception. The team backported the fix to 1.19.",
    href: "https://github.com/kyverno/kyverno/pull/16993",
  },
  {
    label: "OpenYurt #2593",
    title: "Prevented a YurtHub crash on incomplete endpoint data",
    detail: "YurtHub now handles EndpointSlice entries where Kubernetes leaves out the node name.",
    href: "https://github.com/openyurtio/openyurt/pull/2593",
  },
  {
    label: "Music Blocks #6086",
    title: "Kept the editor responsive during recursive programs",
    detail: "I gave the browser time to process clicks between batches of blocks, so you can still stop a running program.",
    href: "https://github.com/sugarlabs/musicblocks/pull/6086",
  },
];

const nudron = experiences.find(({ title }) => title === "Nudron IoT Solutions");

const skills = [
  { area: "Compiler development", tools: "C++, ClangIR, LLVM IR, FileCheck" },
  { area: "Cloud-native systems", tools: "Go, Kubernetes controllers, CEL" },
  { area: "Applications and data", tools: "React Native, Hono, PostgreSQL, Flutter, Python" },
];

export const metadata: Metadata = {
  title: "Developer Portfolio | NSA Raiyyan",
  description: "I’m Raiyyan. I contribute to LLVM and Kyverno, wrote the PikaFlow compiler and work on the SSMS mess app at BITS Pilani.",
};

export default function DeveloperPage() {
  return (
    <PortfolioFrame path="/developer" label="Engineering" index={index} mark={<Code2 />}>
      <nav aria-label="Portfolio sections" className={styles.pageLinks}>
        <Link href="/">← Portfolio home</Link>
        <Link href="/designer">Design portfolio ↗</Link>
      </nav>

      <section className={styles.intro} aria-labelledby="engineering-title">
        <h1 id="engineering-title">Compiler and infrastructure <span>engineering</span></h1>
        <p>I contribute to LLVM’s ClangIR and Kyverno’s Kubernetes controllers. I also wrote the <a href="#pikaflow">PikaFlow compiler</a> and help build the <a href="#ssms">SSMS mess app</a> at BITS Pilani.</p>
        <RecruiterLinks />
      </section>

      <PortfolioSection id="highlights" title="My merged pull requests">
        <ul className={styles.record} aria-label="Public contribution history">
          <li><a href="https://github.com/llvm/llvm-project/pulls?q=is%3Apr+author%3A7se7en72025+is%3Amerged"><strong>7</strong> LLVM merges</a></li>
          <li><a href="https://github.com/kyverno/kyverno/pulls?q=is%3Apr+author%3A7se7en72025+is%3Amerged"><strong>6</strong> Kyverno merges</a></li>
          <li><a href="https://github.com/sugarlabs/musicblocks/pulls?q=is%3Apr+author%3A7se7en72025+is%3Amerged"><strong>27</strong> Music Blocks merges</a></li>
          <li><a href="https://github.com/sugarlabs/musicblocks/pulls?q=is%3Apr+reviewed-by%3A7se7en72025+-author%3A7se7en72025"><strong>53</strong> Music Blocks PRs reviewed</a></li>
        </ul>
        <ul className={styles.proofList}>
          {mergedWork.map((work) => (
            <li key={work.label}>
              <a href={work.href} className={styles.proofLink}>
                <span className={styles.reference}>{work.label}</span>
                <span>
                  <strong>{work.title}</strong>
                  <span className={styles.proofDetail}>{work.detail}</span>
                </span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </PortfolioSection>

      <PortfolioSection id="shipped" title="Projects">
        <article id="pikaflow" className={styles.case}>
          <h3>PikaFlow</h3>
          <p>I wrote a compiler and an interpreter in C++17 for PikaFlow, a statically typed language. Both use the same intermediate representation. That lets me compare what the interpreter does with the code LLVM generates.</p>
          <p>All 33 test suites passed on Linux, including runs with ASan and UBSan enabled. The native Windows build passed all 31 suites.</p>
          <ul className={styles.workLinks}>
            <li><a className={styles.evidenceLink} href="https://github.com/7se7en72025/pikaflow">Source and example program <ArrowUpRight size={15} aria-hidden="true" /></a></li>
            <li><a className={styles.evidenceLink} href="https://github.com/7se7en72025/pikaflow/blob/main/docs/validation.md">Linux and Windows test results <ArrowUpRight size={15} aria-hidden="true" /></a></li>
          </ul>
        </article>
        <article id="ssms" className={styles.case}>
          <h3>SSMS student app</h3>
          <p>At BITS Pilani, we use SSMS to check the mess menu, apply for rebates and sign up for events. I built the QR entry passes and the rebate calendar, which saves drafts and flags dates you’ve already applied for.</p>
          <p>I linked the monthly spending chart to your transactions. Tap a date and you can see exactly what you paid for that day.</p>
          <a className={styles.evidenceLink} href="https://play.google.com/store/apps/details?id=com.ssmsapp.pilani">
            SSMS App on Google Play <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </article>
        <Link className={styles.evidenceLink} href="/projects">More projects <ArrowUpRight size={15} aria-hidden="true" /></Link>
      </PortfolioSection>

      <PortfolioSection id="projects" title="Case studies">
        <article className={styles.case}>
          <h3>Why ClangIR moved a pointer backwards</h3>
          <p>When <code>i</code> is an unsigned int equal to <code>UINT_MAX</code>, negating it wraps to one. ClangIR widened it first, so <code>p + (-i)</code> could move backwards by billions of elements. I fixed the order and added a regression test that also checks <code>p - i</code>, where widening first is correct.</p>
          <a className={styles.evidenceLink} href="https://github.com/llvm/llvm-project/pull/249405">
            Read the fix and regression tests <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </article>

        <article className={styles.case}>
          <h3>Why Kyverno missed a policy exception</h3>
          <p>Kyverno got the update from one cache but read the exception from another. If the second cache lagged behind, a replica could keep enforcing the old policy. I reproduced this in a test and switched both operations to the same cache.</p>
          <ul className={styles.workLinks}>
            <li><a className={styles.evidenceLink} href="https://github.com/kyverno/kyverno/pull/16993">Fix and regression test <ArrowUpRight size={15} aria-hidden="true" /></a></li>
            <li><a className={styles.evidenceLink} href="https://github.com/kyverno/kyverno/pull/17464">Release 1.19 backport <ArrowUpRight size={15} aria-hidden="true" /></a></li>
          </ul>
        </article>
      </PortfolioSection>

      <PortfolioSection id="experience" title="Experience">
        <article className={styles.case}>
          <h3>Sugar Labs</h3>
          <p>In <a href="https://github.com/sugarlabs/musicblocks/pull/5742">Music Blocks</a>, I fixed a bug that left notes playing after you pressed Stop. In <a href="https://github.com/sugarlabs/speak-ai/pull/116">Speak AI</a>, I used request IDs to stop late replies from interrupting a new conversation.</p>
        </article>
        {nudron && (
          <article className={styles.case}>
            <h3>{nudron.title}</h3>
            <p>I built Flutter apps to monitor and control devices in the field. I worked on reconnecting devices and handling old readings when a device went offline.</p>
          </article>
        )}
        <article className={styles.case}>
          <h3>CSIR</h3>
          <p>I went through 16 reports on two highways in Tripura. I used data from 55 soil samples across 13 boreholes to train a random forest to spot weak soil.</p>
          <dl className={styles.metrics}>
            <div><dt>Domain baseline ROC-AUC</dt><dd>0.731</dd></div>
            <div><dt>Random forest ROC-AUC</dt><dd>0.891</dd></div>
          </dl>
          <p>I kept all samples from each borehole together. That way, I could check how well the model worked at locations it hadn’t seen during training.</p>
          <a className={styles.evidenceLink} href="https://github.com/7se7en72025/nh-geotech-risk-ml">
            Review the pipeline and validation <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </article>
        <Link className={styles.evidenceLink} href="/experience">
          See all my experience <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
      </PortfolioSection>

      <PortfolioSection id="opensource" title="Open-source contributions">
        <article className={styles.case}>
          <h3>Cleaning up partially constructed C++ arrays</h3>
          <p>If a constructor throws halfway through an array, C++ has to destroy the objects it has already built. ClangIR was mixing up pointers to rows and pointers to individual objects. I used element pointers at both ends of the range. In my test, the first constructor in the second row throws. The test checks that the program destroys object 1 before object 0 and frees the memory exactly once.</p>
          <a className={styles.evidenceLink} href="https://github.com/llvm/llvm-project/pull/251953">
            LLVM PR #251953 (open) <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </article>
        <ul className={styles.workLinks}>
          <li><a href="https://github.com/llvm/llvm-project/pull/250391">ClangIR naked functions ↗</a></li>
          <li><a href="https://github.com/llvm/llvm-project/pull/250010">Branch hints at -O0 ↗</a></li>
          <li><a href="https://github.com/kyverno/kyverno/pull/18841">Kyverno namespace scoping ↗</a></li>
          <li><a href="https://github.com/kyverno/kyverno/pull/17457">Webhook panic fix ↗</a></li>
          <li><a href="https://github.com/ankidroid/Anki-Android/pulls?q=is%3Apr+author%3A7se7en72025">AnkiDroid ↗</a></li>
          <li><a href="https://github.com/pulls?q=is%3Apr+author%3A7se7en72025">All pull requests ↗</a></li>
          <li><a href={siteConfig.socials.github}>GitHub profile ↗</a></li>
        </ul>
      </PortfolioSection>

      <PortfolioSection id="skills" title="Skills">
        <dl className={styles.skills}>
          {skills.map(({ area, tools }) => <div key={area}><dt>{area}</dt><dd>{tools}</dd></div>)}
        </dl>
      </PortfolioSection>

      <footer id="contact" className={styles.footer}>
        <h2>Contact</h2>
        <RecruiterLinks />
      </footer>
    </PortfolioFrame>
  );
}
