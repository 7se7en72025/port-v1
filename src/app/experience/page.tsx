import type { Metadata } from "next";
import { experiences } from "@/data/experienceData";

export const metadata: Metadata = {
  title: "Experience",
  description: "Open source, internships and campus teams.",
};

export default function ExperiencePage() {
  return (
    <>
      <header className="head">
        <h1>Experience</h1>
        <p>Open source, internships and the teams I work with on campus.</p>
      </header>
      <section className="band paper">
        <ul className="jobs">
          {experiences.map((job) => (
            <li key={job.title}>
              <div>
                <h2>{job.title}</h2>
                <p>{job.role}</p>
                <p className="job-when">{job.dates}<br />{job.location}</p>
              </div>
              <div>
                {job.metrics && (
                  <dl className="metrics">
                    {job.metrics.map((m) => <div key={m.label}><dd>{m.value.replace("-", "−")}</dd><dt>{m.label}</dt></div>)}
                  </dl>
                )}
                <ul className="job-points">
                  {job.description.trim().split("\n").map((line) => <li key={line}>{line.trim()}</li>)}
                </ul>
                <p className="job-tech">{job.tech.join(", ")}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
