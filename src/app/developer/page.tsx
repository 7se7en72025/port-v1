import type { Metadata } from "next";
import Link from "next/link";
import { PointerDemo } from "@/components/pointer-demo";
import { RaceDemo } from "@/components/race-demo";
import { Counts, MergedList, Out } from "@/components/site";
import { Stage } from "@/components/stage";
import { moreContributions, skills } from "@/data/work";

export const metadata: Metadata = {
  title: "Engineering",
  description: "Bugs I’ve fixed in LLVM and Kyverno, my compiler and our mess app.",
};

export default function DeveloperPage() {
  return (
    <>
      <header className="head">
        <h1>Compiler and infrastructure engineering</h1>
        <p>
          I contribute to LLVM’s ClangIR and Kyverno’s Kubernetes controllers. I also wrote the{" "}
          <a href="#pikaflow">PikaFlow compiler</a> and help build the <a href="#ssms">SSMS mess app</a> at BITS Pilani.
        </p>
      </header>

      <section className="band paper" id="merged">
        <h2>My merged pull requests</h2>
        <Counts />
        <MergedList />
      </section>

      <section className="band bug">
        <div className="bug-text">
          <h2>Why ClangIR moved a pointer backwards</h2>
          <p>
            When <code>i</code> is an <code>unsigned int</code> equal to <code>UINT_MAX</code>, negating it wraps to
            one. ClangIR widened it first, so <code>p + (-i)</code> could move backwards by billions of elements.
          </p>
          <p>
            I fixed the order and added a regression test that also checks <code>p - i</code>, where widening first is
            correct.
          </p>
          <Out href="https://github.com/llvm/llvm-project/pull/249405">Read the fix and regression tests</Out>
        </div>
        <Stage className="demo-stage"><PointerDemo /></Stage>
      </section>

      <section className="band blush bug">
        <div className="bug-text">
          <h2>Why Kyverno missed a policy exception</h2>
          <p>
            Kyverno got the update from one cache but read the exception from another. If the second cache lagged behind,
            a replica could keep enforcing the old policy. I reproduced this in a test and switched both operations to
            the same cache.
          </p>
          <div className="case-links">
            <Out href="https://github.com/kyverno/kyverno/pull/16993">Fix and regression test</Out>
            <Out href="https://github.com/kyverno/kyverno/pull/17464">Release 1.19 backport</Out>
          </div>
        </div>
        <Stage className="demo-stage"><RaceDemo /></Stage>
      </section>

      <section className="band sun">
        <div className="pair">
          <div id="pikaflow">
            <h2>PikaFlow</h2>
            <p>
              I wrote a compiler and an interpreter in C++17 for PikaFlow, a statically typed language. Both use the same
              intermediate representation. That lets me compare what the interpreter does with the code LLVM generates.
            </p>
            <p>
              All 33 test suites passed on Linux, including runs with ASan and UBSan enabled. The native Windows build
              passed all 31 suites.
            </p>
            <div className="case-links">
              <Out href="https://github.com/7se7en72025/pikaflow">Source and example program</Out>
              <Out href="https://github.com/7se7en72025/pikaflow/blob/main/docs/validation.md">Linux and Windows test results</Out>
            </div>
          </div>
          <div id="ssms">
            <h2>SSMS student app</h2>
            <p>
              At BITS Pilani, we use SSMS to check the mess menu, apply for rebates and sign up for events. I built the
              QR entry passes and the rebate calendar, which saves drafts and flags dates you’ve already applied for.
            </p>
            <p>
              I linked the monthly spending chart to your transactions. Tap a date and you can see exactly what you paid
              for that day.
            </p>
            <Out href="https://play.google.com/store/apps/details?id=com.ssmsapp.pilani">SSMS App on Google Play</Out>
          </div>
        </div>
      </section>

      <section className="band paper">
        <div className="pair">
          <div>
            <h2>Finding weak soil at CSIR</h2>
            <p>
              I went through 16 reports on two highways in Tripura. I used data from 55 soil samples across 13 boreholes
              to train a random forest to spot weak soil.
            </p>
            <p>
              I kept all samples from each borehole together. That way, I could check how well the model worked at
              locations it hadn’t seen during training.
            </p>
            <Out href="https://github.com/7se7en72025/nh-geotech-risk-ml">Review the pipeline and validation</Out>
          </div>
          <dl className="bars">
            <div style={{ "--v": 0.891 } as React.CSSProperties} data-main="true"><dt>Random forest</dt><dd>0.891</dd></div>
            <div style={{ "--v": 0.731 } as React.CSSProperties}><dt>Domain baseline</dt><dd>0.731</dd></div>
            <p>ROC-AUC, where 1 is a perfect score and 0.5 is a coin toss. Bars start at 0.5.</p>
          </dl>
        </div>
      </section>

      <section className="band ink">
        <div className="pair">
          <div>
            <h2>Cleaning up partially constructed C++ arrays</h2>
            <p>
              If a constructor throws halfway through an array, C++ has to destroy the objects it has already built.
              ClangIR was mixing up pointers to rows and pointers to individual objects. I used element pointers at both
              ends of the range.
            </p>
            <p>
              In my test, the first constructor in the second row throws. The test checks that the program destroys object
              1 before object 0 and frees the memory exactly once.
            </p>
            <Out href="https://github.com/llvm/llvm-project/pull/251953">LLVM PR #251953 (open)</Out>
          </div>
          <div>
            <h2>More contributions</h2>
            <ul className="plain">
              {moreContributions.map((item) => <li key={item.label}><Out href={item.href}>{item.label}</Out></li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="band paper">
        <h2>Skills</h2>
        <dl className="skills">
          {skills.map((skill) => <div key={skill.name}><dt>{skill.name}</dt><dd>{skill.items}</dd></div>)}
        </dl>
        <div className="case-links">
          <Link className="link" href="/projects">More projects</Link>
          <Link className="link" href="/experience">All my experience</Link>
        </div>
      </section>
    </>
  );
}
