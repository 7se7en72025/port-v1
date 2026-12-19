import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { PortfolioSection } from "@/components/portfolio-frame";
import { projectsData } from "@/data/projectsData";
import { AppReleaseLink } from "../app-release-link";
import { designProjects, type DesignProject } from "../design-projects";
import { OasisCaseStudy } from "../oasis-case-study";
import { ProjectGallery } from "../project-gallery";
import { projectMedia } from "../project-media";
import { ProjectVisual } from "../project-visual";
import { ScreenStory } from "../screen-story";
import styles from "../showcase.module.css";

type CasePageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return designProjects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: CasePageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = designProjects.find((item) => item.slug === slug);
  if (!project) notFound();

  return {
    title: `${project.title} | NSA Raiyyan`,
    description: project.description,
  };
}

function StandardCaseStudy({ project }: { project: DesignProject }) {
  const live = projectsData.find((item) => item.slug === project.slug)?.live;
  const media = projectMedia[project.slug];

  return (
    <>
      <header className={styles.caseIntro}>
        <h1>{project.title}</h1>
        <p>{project.description}</p>
        {project.release && <AppReleaseLink release={project.release} />}
      </header>

      {media && <ProjectVisual images={media.cover} layout={media.layout} tone={project.tone} standalone />}

      <div className={styles.caseBrief}>
        <section aria-labelledby="brief-title">
          <h2 className={styles.eyebrow} id="brief-title">What we needed</h2>
          <p>{project.brief}</p>
        </section>
        <section aria-labelledby="role-title">
          <h2 className={styles.eyebrow} id="role-title">What I worked on</h2>
          <p>{project.role}</p>
          <div className={styles.caseLinks}>
            {project.figma && (
              <a className={styles.textLink} href={project.figma} target="_blank" rel="noopener noreferrer">
                Open Figma file <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            )}
            {project.brand && (
              <a className={styles.textLink} href={project.brand} target="_blank" rel="noopener noreferrer">
                Festival branding <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            )}
            {live && !project.release && (
              <a className={styles.textLink} href={live} target="_blank" rel="noopener noreferrer">
                {project.type === "Mobile app" ? "View on Google Play" : "Visit the website"}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            )}
          </div>
        </section>
      </div>

      {media?.layout !== "compare" && (
        <PortfolioSection id="screens" title="Why I chose this layout">
          {project.screens.slice(0, 2).map((screen) => (
            <ScreenStory key={screen.id} project={project} screen={screen} />
          ))}
        </PortfolioSection>
      )}
      {media && <ProjectGallery sections={media.sections} />}
    </>
  );
}

export default async function DesignerCasePage({ params }: CasePageProps) {
  const { slug } = await params;
  const index = designProjects.findIndex((item) => item.slug === slug);
  const project = designProjects[index];
  if (!project) notFound();

  const next = designProjects[index + 1];

  return (
    <div className={styles.casePage}>
      <Link href="/designer#work" className={styles.textLink}>
        <ArrowLeft size={16} aria-hidden="true" /> All work
      </Link>

      {slug === "oasis-app" ? <OasisCaseStudy release={project.release} /> : <StandardCaseStudy project={project} />}

      {next && (
        <Link className={styles.nextProject} href={"/designer/" + next.slug}>
          <span>
            <span className={styles.eyebrow}>Next project</span>
            <span className={styles.nextName}>{next.title}</span>
          </span>
          <ArrowUpRight size={26} aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}
