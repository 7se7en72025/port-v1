import Image from "next/image";
import Link from "next/link";
import { GlyphScene } from "@/components/glyph-scene";
import { PointerDemo } from "@/components/pointer-demo";
import { Counts, MergedList, Out, Phone, ProjectTile } from "@/components/site";
import { Stage } from "@/components/stage";
import { designProjects } from "@/data/design-projects";
import { figmaArtwork } from "@/data/project-media";

const oasisRow = ["events", "food", "home", "show-bolly-nite", "wallet"];
const apogeeRow = ["15-73", "15-67", "15-70"] as const;
const tiles = ["swd-redesign", "oasis-website", "apogee-website", "festival-print"];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-view">
        <Image className="hero-art" src="/hero/oasis-scene.webp" alt="" fill preload unoptimized />
        <GlyphScene />
        <div className="hero-text">
          <h1>I fix compilers and design festival apps.</h1>
          <p>
            Hi, I’m Raiyyan. I study at BITS Pilani. I work on compilers and Kubernetes, and I design apps for our
            college fests.
          </p>
          <div className="hero-links">
            <Link className="button" href="/designer">See my design work</Link>
            <Link className="button button-line" href="/developer">See my engineering</Link>
          </div>
        </div>
        </div>
      </section>

      <section className="feature" data-tone="oasisApp">
        <div className="feature-text">
          <h2>Oasis 2025 app</h2>
          <p>I helped design the Oasis app for checking event timings, ordering food and splitting bills.</p>
          <p><strong>1K+ downloads on Google Play</strong></p>
          <Link className="button" href="/designer/oasis-app">How we designed it</Link>
        </div>
        <Stage className="phones phones-five">
          {oasisRow.map((name) => (
            <Phone key={name} src={`/design-work/oasis-app/${name}.webp`} alt={`Oasis app, ${name.replaceAll("-", " ")} screen`} width={786} height={1704} sizes="(min-width: 800px) 22vw, 48vw" />
          ))}
        </Stage>
      </section>

      <section className="feature feature-side" data-tone="apogeeApp">
        <div className="feature-text">
          <h2>APOGEE 2026 app</h2>
          <p>For APOGEE, our technical fest, I designed the home screen, food menu and show booking screens.</p>
          <p><strong>1K+ downloads on Google Play</strong></p>
          <Link className="button" href="/designer/apogee-app">See the screens</Link>
        </div>
        <Stage className="phones phones-three">
          {apogeeRow.map((id) => (
            <Phone key={id} src={figmaArtwork[id].src} alt={figmaArtwork[id].alt ?? figmaArtwork[id].title} width={430} height={932} sizes="(min-width: 800px) 22vw, 40vw" />
          ))}
        </Stage>
      </section>

      <section className="tiles tiles-home" aria-label="More design work">
        {tiles.map((slug) => <ProjectTile key={slug} project={designProjects.find((p) => p.slug === slug)!} />)}
      </section>
      <p className="tiles-more"><Link className="link" href="/designer">All nine design projects</Link></p>

      <section className="band bug">
        <div className="bug-text">
          <h2>The pointer that moved backwards</h2>
          <p>
            When <code>i</code> is an <code>unsigned int</code> equal to <code>UINT_MAX</code>, negating it wraps to
            one. ClangIR widened it first, so <code>p + (-i)</code> could move backwards by billions of elements.
          </p>
          <p>I fixed the order and added a regression test. Switch between the two to see what changed.</p>
          <Out href="https://github.com/llvm/llvm-project/pull/249405">Read the fix and regression tests</Out>
        </div>
        <Stage className="demo-stage"><PointerDemo /></Stage>
      </section>

      <section className="band paper">
        <h2>My merged pull requests</h2>
        <Counts />
        <MergedList />
        <p><Link className="link" href="/developer">More engineering work</Link></p>
      </section>

      <section className="band sun">
        <div className="pair">
          <div>
            <h2>PikaFlow</h2>
            <p>
              I wrote a compiler and an interpreter in C++17 for PikaFlow, a statically typed language. All 33 test
              suites passed on Linux, including runs with ASan and UBSan enabled.
            </p>
            <Out href="https://github.com/7se7en72025/pikaflow">Source and example program</Out>
          </div>
          <div>
            <h2>SSMS student app</h2>
            <p>
              At BITS Pilani, we use SSMS to check the mess menu, apply for rebates and sign up for events. I built the
              QR entry passes, the rebate calendar and the monthly spending chart.
            </p>
            <Out href="https://play.google.com/store/apps/details?id=com.ssmsapp.pilani">SSMS App on Google Play</Out>
          </div>
        </div>
      </section>
    </>
  );
}
