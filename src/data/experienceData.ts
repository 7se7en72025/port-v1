// Shared experience timeline data.
// Consumed by the home-page <ExperienceList /> and the full /experience page,
// which previously each carried their own copy of this array.

export type ExperienceData = {
  title: string;
  role: string;
  dates: string;
  location: string;
  src: string;
  type?: string;
  imageFit?: "contain" | "cover";
  imageZoom?: number;
  description: string;
  tech: string[];
  metrics?: { label: string; value: string }[];
  screenshot?: string;
};

export const experiences: ExperienceData[] = [
  {
    title: "LLVM",
    role: "Open-source contributor",
    dates: "Nov 2026 – Dec 2026",
    location: "Remote",
    src: "",
    description: `
      I added support for preserve_none in ClangIR, including calls through function pointers.
      One bug I fixed made a pointer move backwards because ClangIR widened an unsigned index too early.
      At -O0, ClangIR sometimes dropped calls inside branch hints. I fixed this and added a test that checks both calls run.
    `,
    tech: ["C++", "ClangIR", "LLVM IR", "FileCheck"],
  },
  {
    title: "Kyverno",
    role: "Open-source contributor",
    dates: "Jun 2026 – Nov 2026",
    location: "Remote",
    src: "",
    description: `
      I fixed how Kyverno finds existing resources for a namespaced policy, including when it restores its cache.
      The regression tests cover both namespaced and cluster-wide policies.
      I fixed a stale read of policy exceptions and a webhook crash when a rule had no Scope.
    `,
    tech: ["Go", "Kubernetes", "CEL"],
  },
  {
    title: "Nudron IoT Solutions",
    role: "Flutter Developer",
    dates: "Feb 2026 – May 2026",
    location: "Remote",
    src: "",
    description: `
      I built Flutter apps to monitor and control devices using live readings from the backend.
      The screens share the same device state, so a new reading shows up wherever it’s needed.
      I worked with the hardware team on reconnecting devices and handling stale readings.
    `,
    tech: ["Flutter", "Dart", "REST APIs", "IoT"],
  },
  {
    title: "CSIR",
    role: "AI/ML Engineer (PS1)",
    dates: "2025 – 2026",
    location: "Remote",
    src: "",
    description: `
      I extracted field and lab tables from 16 borehole reports for NH-208 and NH-108B in Tripura.
      To test how well the model identified weak soil at new sites, I grouped the 55 samples by borehole.
      I ranked drilling sites by risk and checked the ranking against separate measurements of bearing capacity.
    `,
    tech: ["Python", "Machine learning", "Geotechnical engineering"],
    metrics: [
      { label: "Reports", value: "16" },
      { label: "Model samples", value: "55" },
      { label: "ROC-AUC", value: "0.891" },
    ],
  },
  {
    title: "WSC Private Limited",
    role: "Co-Founder",
    dates: "Apr 2026 – Present",
    location: "Remote",
    src: "",
    description: `
      I co-founded WSC and built WonStepCareer, a campus placement platform.
      The platform matches students to openings based on verified skills, irrespective of their branch or CGPA.
      I built a tool that suggests skills for student profiles and helps recruiters shortlist candidates.
    `,
    tech: ["React", "TypeScript", "Node.js", "PostgreSQL"],
  },
  {
    title: "Speak AI",
    role: "Software developer",
    dates: "Mar 2026 – Present",
    location: "Remote",
    src: "",
    description: `
      I connected Kokoro’s speech synthesis to the chatbot in Speak AI.
      Each request now has an ID, so an older reply can’t interrupt a newer conversation.
    `,
    tech: ["Python", "SLM", "LLM", "Kokoro", "TTS"],
  },
  {
    title: "Andhra Samithi",
    role: "Technical Lead",
    dates: "Apr 2026 – Present",
    location: "BITS Pilani",
    src: "",
    description: `
      I ran sessions on Git, web development and hosting for junior members.
      I built the club website, including the committee directory and an archive of past events.
    `,
    tech: ["Web Development", "Git", "Hosting"],
  },
  {
    title: "Sugar Labs",
    role: "Software developer",
    dates: "2024 – Present",
    location: "Remote",
    src: "",
    description: `
      I grouped highlight updates by animation frame so Music Blocks could keep up with playback without skipping transitions.
      My other changes included a progress indicator for Kokoro voice downloads and fixes to the Sugar Labs website and Maze.
    `,
    tech: ["JavaScript", "Python", "Web Audio"],
  },
  {
    title: "Product Design Club",
    role: "UI/UX Lead",
    dates: "Aug 2025 – Feb 2026",
    location: "BITS Pilani",
    src: "",
    description: `
      I led a team of 12 designers working on apps and club projects.
      Over 50 students attended my workshops on Figma and interface design.
      We built a shared component library that cut prototyping time by 40%.
    `,
    tech: ["Figma", "Design Systems", "UI/UX"],
    metrics: [
      { label: "Designers Led", value: "12" },
      { label: "Students Taught", value: "50+" },
      { label: "Prototyping Time", value: "-40%" },
    ],
  },
  {
    title: "Department of Visual Media",
    role: "UI/UX Designer",
    dates: "Mar 2025 – Present",
    location: "BITS Pilani",
    src: "",
    description: `
      I helped design the apps for Oasis 2025 and APOGEE 2026.
      Both apps share design components for schedules, registration, campus maps and crowd updates.
      I reviewed the React Native builds with the developers before the apps went live on Google Play.
    `,
    tech: ["Figma", "Design Systems", "UI/UX"],
  },
];
