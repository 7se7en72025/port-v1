import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Stage } from "@/components/stage";
import type { DesignProject } from "@/data/design-projects";
import { projectMedia, type GalleryImage } from "@/data/project-media";
import { counts, merged } from "@/data/work";
import { siteConfig } from "@/data/siteConfig";

export function Out({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a className="link" href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <ArrowUpRight size={18} aria-hidden="true" />
    </a>
  );
}

const pages = [
  { href: "/designer", label: "Design" },
  { href: "/developer", label: "Engineering" },
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" },
  { href: "/resume", label: "CV" },
];

export function Nav() {
  return (
    <header className="nav">
      <Link href="/" className="nav-name">NSA Raiyyan</Link>
      <nav aria-label="Main">
        {pages.map((page) => <Link key={page.href} href={page.href}>{page.label}</Link>)}
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer id="contact" className="contact">
      <h2>Say hello</h2>
      <a className="contact-mail" href={`mailto:${siteConfig.contactEmail}`}>
        {siteConfig.contactEmail.split("@")[0]}<wbr />@{siteConfig.contactEmail.split("@")[1]}
      </a>
      <div className="contact-links">
        <Out href={siteConfig.socials.linkedin}>LinkedIn</Out>
        <Out href={siteConfig.socials.github}>GitHub</Out>
        <a className="link" href={siteConfig.resume.pdf} download>Download CV</a>
      </div>
      <p>NSA Raiyyan, BITS Pilani</p>
    </footer>
  );
}

const oasisCover = ["show-bolly-nite", "home", "even-split"].map((name) => ({
  title: "", src: `/design-work/oasis-app/${name}.webp`, width: 786, height: 1704,
}));

export function ProjectArt({ project, sizes, eager }: { project: DesignProject; sizes: string; eager?: boolean }) {
  const media = projectMedia[project.slug];
  const images: GalleryImage[] = media?.cover ?? oasisCover;
  return (
    <Stage className="art-stage">
    <div className="art" data-layout={media?.layout ?? "app"}>
      {images.map((image) => (
        <Image key={image.src} src={image.src} alt="" width={image.width} height={image.height} sizes={sizes} loading={eager ? "eager" : "lazy"} />
      ))}
    </div>
    </Stage>
  );
}

/** A solid phone: a stack of slabs gives the body real thickness as it turns. */
export function Phone({ src, alt, width, height, sizes }: { src: string; alt: string; width: number; height: number; sizes: string }) {
  return (
    <div className="phone">
      {[1, 2, 3, 4, 5, 6, 7].map((i) => <i key={i} style={{ "--z": -i } as React.CSSProperties} />)}
      <Image src={src} alt={alt} width={width} height={height} sizes={sizes} />
      <span className="glare" />
    </div>
  );
}

export function ProjectTile({ project }: { project: DesignProject }) {
  return (
    <Link href={`/designer/${project.slug}`} className="tile" data-tone={project.tone}>
      <ProjectArt project={project} sizes="(min-width: 800px) 45vw, 90vw" />
      <div className="tile-text">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        {project.release && <p><strong>{project.release.downloadCount} downloads on Google Play</strong></p>}
      </div>
    </Link>
  );
}

export function Counts() {
  return (
    <ul className="counts">
      {counts.map((c) => (
        <li key={c.label}>
          <a href={c.href} target="_blank" rel="noopener noreferrer"><strong>{c.value}</strong><span>{c.label}</span></a>
        </li>
      ))}
    </ul>
  );
}

export function MergedList() {
  return (
    <ul className="merged">
      {merged.map((pr) => (
        <li key={pr.ref}>
          <a href={pr.href} target="_blank" rel="noopener noreferrer">
            <span className="merged-ref">{pr.ref}</span>
            <span><strong>{pr.title}</strong><span>{pr.text}</span></span>
            <ArrowUpRight size={24} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}
