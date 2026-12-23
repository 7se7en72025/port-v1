import type { Metadata } from "next";
import Image from "next/image";
import { Out } from "@/components/site";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = { title: "CV", description: "NSA Raiyyan’s CV." };

export default function ResumePage() {
  return (
    <>
      <header className="head">
        <h1>CV</h1>
        <div className="case-links">
          <a className="button" href={siteConfig.resume.pdf} download>Download PDF</a>
          <Out href={siteConfig.resume.pdf}>Open in a new tab</Out>
        </div>
      </header>
      <section className="cv">
        <Image src={siteConfig.resume.image} alt="Preview of NSA Raiyyan’s CV. Use Download PDF for the readable text version." width={1700} height={2200} sizes="(min-width: 940px) 900px, 94vw" loading="eager" />
      </section>
    </>
  );
}
