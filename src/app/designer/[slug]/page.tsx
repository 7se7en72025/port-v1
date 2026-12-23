import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Compare } from "@/components/compare";
import { Out, ProjectArt } from "@/components/site";
import { Zoom } from "@/components/zoom";
import { designProjects, type DesignProject } from "@/data/design-projects";
import { oasisBoards, oasisScreenGroups, oasisWorkflow } from "@/data/oasis-content";
import { projectMedia } from "@/data/project-media";

type Props = { params: Promise<{ slug: string }> };

const liveSites: Record<string, string> = { "apogee-website": "https://bits-apogee.org" };

export const dynamicParams = false;

export function generateStaticParams() {
  return designProjects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = designProjects.find((item) => item.slug === slug);
  return project ? { title: project.title, description: project.description } : {};
}

function OasisStory() {
  return (
    <>
      <section className="band paper">
        <h2>How we designed the home screen</h2>
        <ol className="process">
          {oasisWorkflow.map((step) => {
            const board = oasisBoards.find((b) => b.stage === step.id);
            return (
              <li key={step.id} id={step.id} data-board={Boolean(board)}>
                <div>
                  <h3>{step.name}</h3>
                  <p>{step.description}</p>
                  {board && <Out href={board.figma}>Open in Figma</Out>}
                </div>
                {board && <Zoom image={board} sizes="(min-width: 900px) 58vw, 92vw" />}
              </li>
            );
          })}
        </ol>
      </section>
      <div id="final-screens">
        {oasisScreenGroups.map((group) => (
          <section className="band ink" key={group.title}>
            <h2>{group.title}</h2>
            <p>{group.description}</p>
            <div className="notes">
              {group.screens.map((screen) => (
                <div key={screen.name}>
                  <Zoom image={screen} sizes="(min-width: 900px) 24vw, 70vw" />
                  <p>{screen.note}</p>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}

function Story({ project }: { project: DesignProject }) {
  const media = projectMedia[project.slug]!;
  return (
    <>
      <section className="band paper">
        <div className="pair">
          <div><h2>What we needed</h2><p>{project.brief}</p></div>
          <div><h2>What I worked on</h2><p>{project.role}</p></div>
        </div>
      </section>
      {media.layout !== "compare" && (
        <section className="band blush">
          <h2>Why I chose this layout</h2>
          {project.screens.slice(0, 2).map((screen) => (
            <div className="reason" key={screen.id} data-tall={screen.height > screen.width}>
              <Zoom image={screen} sizes="(min-width: 900px) 62vw, 92vw" />
              <div><h3>{screen.decisionTitle}</h3><p>{screen.decision}</p></div>
            </div>
          ))}
        </section>
      )}
      {media.sections.map((section) => (
        <section className="band paper" key={section.title}>
          <h2>{section.title}</h2>
          {section.layout === "compare" ? (
            <Compare before={section.images[0]} after={section.images[1]} name={section.title.toLowerCase()} />
          ) : (
            <div className="shots" data-layout={section.layout}>
              {section.images.map((image) => (
                <Zoom key={image.src} image={image} sizes={section.layout === "wide" ? "(min-width: 900px) 48vw, 92vw" : "(min-width: 900px) 24vw, 45vw"} />
              ))}
            </div>
          )}
        </section>
      ))}
    </>
  );
}

export default async function CasePage({ params }: Props) {
  const { slug } = await params;
  const index = designProjects.findIndex((item) => item.slug === slug);
  const project = designProjects[index];
  if (!project) notFound();
  const next = designProjects[(index + 1) % designProjects.length];
  const oasis = slug === "oasis-app";

  return (
    <>
      <header className="case-head" data-tone={project.tone}>
        <div>
          <Link className="link" href="/designer">All design work</Link>
          <h1>{project.title}</h1>
          <p>
            {oasis
              ? "I co-designed the app for Oasis, our cultural fest at BITS Pilani. Students used it to check event timings, order food and split bills with friends."
              : project.description}
          </p>
          <div className="case-links">
            {oasis && <a className="link" href="#final-screens">Final screens</a>}
            {project.release && <Out href={project.release.googlePlayUrl}>{project.release.downloadCount} downloads on Google Play</Out>}
            {liveSites[slug] && <Out href={liveSites[slug]}>Visit the website</Out>}
            {project.figma && <Out href={project.figma}>Open Figma file</Out>}
          </div>
        </div>
        <ProjectArt project={project} sizes="(min-width: 900px) 50vw, 90vw" eager />
      </header>
      {oasis ? <OasisStory /> : <Story project={project} />}
      <Link className="next" href={`/designer/${next.slug}`} data-tone={next.tone}>
        <span>Next project</span>
        <strong>{next.title}</strong>
      </Link>
    </>
  );
}
