import type { ComponentType } from "react";
import { Network, Search } from "lucide-react";
import {
  SiNextdotjs,
  SiTypescript,
  SiReact,
  SiThreedotjs,
  SiPrisma,
  SiCloudflare,
  SiLangchain,
  SiNodedotjs,
  SiFramer,
  SiTailwindcss,
  SiBun,
  SiEslint,
  SiRadixui,
  SiChartdotjs,
  SiGithub,
  SiFastapi,
  SiRedis,
  SiCelery,
  SiTldraw,
  SiCss,
  SiPython,
  SiAnthropic,
  SiClaude,
  SiGooglegemini,
  SiMeta,
  SiJavascript,
  SiGreensock,
  SiDrizzle,
  SiPostgresql,
  SiGo,
} from "react-icons/si";

export type TechIcon = ComponentType<{ className?: string }>;
export type TechKey =
  | "next" | "ts" | "react" | "three" | "prisma" | "cloud" | "langchain" | "langgraph" | "rag"
  | "node" | "motion" | "tailwind" | "bun" | "eslint" | "radixui" | "charts" | "github" | "fastapi"
  | "redis" | "celery" | "tldraw" | "css3" | "python" | "anthropic" | "claude" | "gemini" | "llama"
  | "js" | "gsap" | "drizzle" | "postgres" | "go";

export type TechItem = TechKey | { label: string; tooltip?: string; };

export interface Project {
  slug: string;
  title: string;
  imageTitle: string;
  src: string;
  lightModeSrc?: string;
  video: string;
  description: string;
  tech: TechItem[];
  github: string;
  live: string;
  starsText?: string;
  backgroundImage?: string;
  hasPin: boolean;
  status?: "live" | "building" | "not-started";
}

export const iconMap: Record<TechKey, TechIcon> = {
  next: SiNextdotjs, ts: SiTypescript, react: SiReact, three: SiThreedotjs, prisma: SiPrisma,
  cloud: SiCloudflare, langchain: SiLangchain, langgraph: Network, rag: Search, node: SiNodedotjs,
  motion: SiFramer, tailwind: SiTailwindcss, bun: SiBun, eslint: SiEslint, radixui: SiRadixui,
  charts: SiChartdotjs, github: SiGithub, fastapi: SiFastapi, redis: SiRedis, celery: SiCelery,
  tldraw: SiTldraw, css3: SiCss, python: SiPython, anthropic: SiAnthropic, claude: SiClaude,
  gemini: SiGooglegemini, llama: SiMeta, js: SiJavascript, gsap: SiGreensock, drizzle: SiDrizzle,
  postgres: SiPostgresql, go: SiGo,
};

export const techNames: Record<TechKey, string> = {
  next: "Next.js", ts: "TypeScript", react: "React", three: "Three.js", prisma: "Prisma",
  cloud: "Cloudflare", langchain: "LangChain", langgraph: "LangGraph", rag: "RAG",
  node: "Node.js", motion: "Framer Motion", tailwind: "Tailwind CSS", bun: "Bun", eslint: "ESLint",
  radixui: "Radix UI", charts: "Charts", github: "GitHub API", fastapi: "FastAPI", redis: "Redis",
  celery: "Celery", tldraw: "tldraw", css3: "CSS3", python: "Python", anthropic: "Anthropic",
  claude: "Claude", gemini: "Gemini", llama: "LLaMA", js: "JavaScript", gsap: "GSAP",
  drizzle: "Drizzle", postgres: "PostgreSQL", go: "Go",
};

export const projectsData: Project[] = [
  {
    slug: "speak-ai",
    title: "Speak AI",
    imageTitle: "Voice Engine",
    src: "/project-image/speak-ai.png",
    backgroundImage: "/project-image/speak-ai.png",
    video: "/demos/speak-ai.mp4",
    description:
      "I fixed a bug in Sugar Labs’ Speak AI where the app could read out an old reply after you’d already asked another question.",
    tech: ["python", "llama", { label: "Kokoro", tooltip: "Kokoro TTS" }],
    // Upstream, not the personal fork. The fork reads 1 star; sugarlabs/speak-ai
    // is the project actually being contributed to.
    github: "https://github.com/sugarlabs/speak-ai",
    live: "",
    hasPin: false,
    status: "building",
  },
  {
    slug: "oasis-app",
    title: "Oasis App",
    imageTitle: "Oasis 2025 app home screen",
    src: "/design-work/oasis-app/home.webp",
    backgroundImage: "/design-work/figma/9-3627.webp",
    video: "",
    // Design credit, not engineering credit — the tech list names the design
    // tools because listing a build stack would imply he wrote the app. DVM's
    // dev team shipped it in React Native.
    description: "I helped design the Oasis 2025 app. Students could check event timings, find venues on the campus map and see how crowded they were.",
    tech: [{ label: "Figma" }, { label: "Design Systems" }, { label: "UI/UX" }],
    github: "",
    live: "https://play.google.com/store/apps/details?id=com.dvm.oasis2025rn&hl=en_IN",
    hasPin: false,
    status: "live",
  },
  {
    slug: "apogee-app",
    title: "APOGEE 2026 app",
    imageTitle: "APOGEE 2026 handheld-style home screen",
    src: "/design-work/figma/15-67.webp",
    backgroundImage: "/design-work/figma/16-3851.webp",
    video: "",
    description: "I designed the home screen, food ordering and show bookings for the APOGEE 2026 app.",
    tech: [{ label: "Figma" }, { label: "Design Systems" }, { label: "UI/UX" }],
    github: "",
    live: "https://play.google.com/store/apps/details?id=org.bitsdvm.apogee2026&hl=en_IN",
    hasPin: false,
    status: "live",
  },
  {
    slug: "apogee-website",
    title: "APOGEE 2026 website",
    imageTitle: "APOGEE 2026 registration page",
    src: "/design-work/figma/15-92.webp",
    backgroundImage: "/design-work/figma/15-89.webp",
    video: "",
    description: "I worked on the APOGEE website, where students could browse events, look up speakers and register.",
    tech: [{ label: "Figma" }, { label: "Design Systems" }, { label: "UI/UX" }],
    github: "",
    live: "https://bits-apogee.org",
    hasPin: false,
    status: "live",
  },
  {
    slug: "nyxa-ui",
    title: "Gear5 UI",
    imageTitle: "Landing Page",
    src: "/project-image/gear5.jpg",
    backgroundImage: "/project-image/gear5.jpg",
    video: "",
    description:
      "I built seven React components and a portfolio template. You can install the source files with the shadcn CLI and edit them in your project.",
    tech: ["react", "tailwind"],
    github: "https://github.com/7se7en72025/gear5-ui",
    live: "https://gear5-ui.vercel.app",
    hasPin: false,
    status: "live",
  },
  {
    slug: "pikapika",
    title: "pikapika",
    imageTitle: "Language",
    src: "/project-image/pikapika.png",
    backgroundImage: "/project-image/pikapika.png",
    video: "",
    description: "I wrote a small stack-based language in Go, including the lexer, recursive descent parser and typed syntax tree.",
    tech: ["go"],
    github: "https://github.com/7se7en72025/pikapika",
    live: "",
    hasPin: false,
    status: "building",
  },
  {
    slug: "logdy",
    title: "Logdy",
    imageTitle: "Dashboard",
    src: "/project-image/logdy.png",
    backgroundImage: "/project-image/logdy.png",
    video: "",
    description:
      "I built Logdy to watch logs as they come in. It streams entries from Postgres to a Next.js dashboard and lets you search them in plain English.",
    tech: ["next", "ts", "drizzle", "postgres"],
    github: "https://github.com/7se7en72025/Logdy",
    live: "https://logdy.vercel.app",
    hasPin: false,
    status: "live",
  },
  {
    slug: "opendiff",
    title: "OpenDiff",
    imageTitle: "Review UI",
    src: "/project-image/opendiff.png",
    backgroundImage: "/project-image/opendiff.png",
    video: "",
    description:
      "I built a pull request review tool in Rust. WebSockets keep reviewers in sync, and a cache cuts down on calls to GitHub.",
    tech: [{ label: "Rust" }, { label: "Actix", tooltip: "Actix-web" }, { label: "MongoDB" }, "github"],
    github: "https://github.com/7se7en72025/OpenDiff",
    live: "",
    hasPin: false,
    status: "building",
  },
  {
    slug: "glyphstage",
    title: "GlyphStage",
    imageTitle: "Motion Library",
    src: "/project-image/glyphstage.jpg",
    backgroundImage: "/project-image/glyphstage.jpg",
    video: "",
    description: "I built a browser editor that turns video into moving text. You can try a sample scene or choose a clip from your device.",
    tech: [{ label: "Canvas" }, { label: "Video" }],
    github: "https://github.com/7se7en72025/glyphstage",
    live: "https://glyphstage.vercel.app/app/",
    hasPin: false,
    status: "live",
  },
];
