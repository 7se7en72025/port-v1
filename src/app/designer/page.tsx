import type { Metadata } from "next";
import { ProjectTile } from "@/components/site";
import { designProjects } from "@/data/design-projects";

export const metadata: Metadata = {
  title: "Design",
  description: "Apps, websites and posters for Oasis, APOGEE and other campus teams.",
};

export default function DesignerPage() {
  return (
    <>
      <header className="head">
        <h1>Apps and websites for campus life</h1>
        <p>
          At BITS Pilani, I’ve worked on the apps we use during Oasis and APOGEE, the portal where we check our mess
          bills and the posters you see around campus.
        </p>
      </header>
      <section className="tiles tiles-all" aria-label="Design projects">
        {designProjects.map((project) => <ProjectTile key={project.slug} project={project} />)}
      </section>
    </>
  );
}
