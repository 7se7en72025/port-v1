import Link from "next/link";
import { ArrowUpRight, FileText, Mail } from "lucide-react";
import { hasResume, siteConfig } from "@/data/siteConfig";
import styles from "./portfolio-frame.module.css";

export function RecruiterLinks() {
  return (
    <div className={styles.recruiterLinks}>
      {hasResume && (
        <Link className={styles.resumeLink} href="/resume">
          <FileText size={15} aria-hidden="true" /> CV
        </Link>
      )}
      <a href={`mailto:${siteConfig.contactEmail}`} className={styles.contactLink}>
        <Mail size={15} aria-hidden="true" /> Email
      </a>
      {siteConfig.socials.linkedin && (
        <a className={styles.contactLink} href={siteConfig.socials.linkedin} target="_blank" rel="noopener noreferrer">
          LinkedIn <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      )}
    </div>
  );
}
