import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Out } from "@/components/site";
import { builds } from "@/data/work";

export const metadata: Metadata = {
  title: "Projects",
  description: "Tools, languages and interfaces I’ve built.",
};

export default function ProjectsPage() {
  return (
    <>
      <header className="head">
        <h1>Things I’ve built</h1>
        <p>
          Tools, components and small languages. The fest apps and websites are on the{" "}
          <Link href="/designer">design page</Link>, and PikaFlow is under <Link href="/developer#pikaflow">engineering</Link>.
        </p>
      </header>
      <div className="builds">
        {builds.map((build) => (
          <article key={build.slug} id={build.slug} className="build">
            <div className="build-media">
              {build.video ? (
                <video controls preload="none" playsInline poster={build.image} aria-label={`${build.title} demo`}>
                  <source src={build.video} type="video/mp4" />
                </video>
              ) : (
                <Image src={build.image} alt={build.alt} width={build.size[0]} height={build.size[1]} sizes="(min-width: 900px) 58vw, 92vw" />
              )}
            </div>
            <div className="build-text">
              <h2>{build.title}</h2>
              <p>{build.text}</p>
              <p className="build-meta">{build.status}. {build.tech}.</p>
              <div className="case-links">
                {build.live && <Out href={build.live}>Try it</Out>}
                <Out href={build.code}>Source code</Out>
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
