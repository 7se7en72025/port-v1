const gh = "https://github.com/";
const mergedBy = (repo: string) => `${gh}${repo}/pulls?q=is%3Apr+author%3A7se7en72025+is%3Amerged`;

export const counts = [
  { value: "7", label: "LLVM merges", href: mergedBy("llvm/llvm-project") },
  { value: "6", label: "Kyverno merges", href: mergedBy("kyverno/kyverno") },
  { value: "27", label: "Music Blocks merges", href: mergedBy("sugarlabs/musicblocks") },
  {
    value: "53",
    label: "Music Blocks PRs reviewed",
    href: `${gh}sugarlabs/musicblocks/pulls?q=is%3Apr+reviewed-by%3A7se7en72025+-author%3A7se7en72025`,
  },
];

export const merged = [
  {
    ref: "LLVM #250396",
    title: "Added preserve_none support to ClangIR",
    text: "ClangIR now respects the calling convention on function definitions, direct calls and calls through function pointers.",
    href: `${gh}llvm/llvm-project/pull/250396`,
  },
  {
    ref: "LLVM #249405",
    title: "Fixed a pointer arithmetic miscompile",
    text: "ClangIR was widening an unsigned index too early. An expression that should have advanced the pointer by one element moved it backwards.",
    href: `${gh}llvm/llvm-project/pull/249405`,
  },
  {
    ref: "Kyverno #16993",
    title: "Fixed a race that could leave replicas enforcing different policies",
    text: "I fixed a stale cache read that could cause Kyverno to ignore an exception. The team backported the fix to 1.19.",
    href: `${gh}kyverno/kyverno/pull/16993`,
  },
  {
    ref: "OpenYurt #2593",
    title: "Prevented a YurtHub crash on incomplete endpoint data",
    text: "YurtHub now handles EndpointSlice entries where Kubernetes leaves out the node name.",
    href: `${gh}openyurtio/openyurt/pull/2593`,
  },
  {
    ref: "Music Blocks #6086",
    title: "Kept the editor responsive during recursive programs",
    text: "I gave the browser time to process clicks between batches of blocks, so you can still stop a running program.",
    href: `${gh}sugarlabs/musicblocks/pull/6086`,
  },
];

export const moreContributions = [
  { label: "ClangIR naked functions", href: `${gh}llvm/llvm-project/pull/250391` },
  { label: "Branch hints at -O0", href: `${gh}llvm/llvm-project/pull/250010` },
  { label: "Kyverno namespace scoping", href: `${gh}kyverno/kyverno/pull/18841` },
  { label: "Webhook panic fix", href: `${gh}kyverno/kyverno/pull/17457` },
  { label: "AnkiDroid", href: `${gh}ankidroid/Anki-Android/pulls?q=is%3Apr+author%3A7se7en72025` },
  { label: "All pull requests", href: `${gh}pulls?q=is%3Apr+author%3A7se7en72025` },
  { label: "GitHub profile", href: `${gh}7se7en72025` },
];

export const skills = [
  { name: "Compiler development", items: "C++, ClangIR, LLVM IR, FileCheck" },
  { name: "Cloud-native systems", items: "Go, Kubernetes controllers, CEL" },
  { name: "Applications and data", items: "React Native, Hono, PostgreSQL, Flutter, Python" },
];

export type Build = {
  slug: string;
  title: string;
  text: string;
  tech: string;
  status: "Live" | "In progress";
  image: string;
  size: [number, number];
  alt: string;
  video?: string;
  code: string;
  live?: string;
};

export const builds: Build[] = [
  {
    slug: "glyphstage",
    title: "GlyphStage",
    text: "I built a browser editor that turns video into moving text. You can try a sample scene or choose a clip from your device.",
    tech: "Canvas, Video",
    status: "Live",
    image: "/project-image/glyphstage.jpg",
    size: [1360, 820],
    alt: "GlyphStage motion library with scenes drawn in coloured characters",
    code: `${gh}7se7en72025/glyphstage`,
    live: "https://glyphstage.vercel.app/app/",
  },
  {
    slug: "nyxa-ui",
    title: "Gear5 UI",
    text: "I built seven React components and a portfolio template. You can install the source files with the shadcn CLI and edit them in your project.",
    tech: "React, Tailwind CSS",
    status: "Live",
    image: "/project-image/gear5.jpg",
    size: [1360, 820],
    alt: "Gear5 UI landing page",
    code: `${gh}7se7en72025/gear5-ui`,
    live: "https://gear5-ui.vercel.app",
  },
  {
    slug: "speak-ai",
    title: "Speak AI",
    text: "I fixed a bug in Sugar Labs’ Speak AI where the app could read out an old reply after you’d already asked another question.",
    tech: "Python, LLaMA, Kokoro",
    status: "In progress",
    image: "/project-image/speak-ai.png",
    size: [1024, 768],
    alt: "Speak AI face with five eyes and a waveform mouth",
    video: "/demos/speak-ai.mp4",
    code: `${gh}sugarlabs/speak-ai`,
  },
  {
    slug: "logdy",
    title: "Logdy",
    text: "I built Logdy to watch logs as they come in. It streams entries from Postgres to a Next.js dashboard and lets you search them in plain English.",
    tech: "Next.js, TypeScript, Drizzle, PostgreSQL",
    status: "Live",
    image: "/project-image/logdy.png",
    size: [1440, 900],
    alt: "Logdy dashboard with search and a live log table",
    code: `${gh}7se7en72025/Logdy`,
    live: "https://logdy.vercel.app",
  },
  {
    slug: "opendiff",
    title: "OpenDiff",
    text: "I built a pull request review tool in Rust. WebSockets keep reviewers in sync, and a cache cuts down on calls to GitHub.",
    tech: "Rust, Actix, MongoDB, GitHub API",
    status: "In progress",
    image: "/project-image/opendiff.png",
    size: [1060, 1070],
    alt: "OpenDiff form for loading a repository’s pull requests",
    code: `${gh}7se7en72025/OpenDiff`,
  },
  {
    slug: "pikapika",
    title: "pikapika",
    text: "I wrote a small stack-based language in Go, including the lexer, recursive descent parser and typed syntax tree.",
    tech: "Go",
    status: "In progress",
    image: "/project-image/pikapika.png",
    size: [1060, 712],
    alt: "Go source code for the pikapika lexer",
    code: `${gh}7se7en72025/pikapika`,
  },
];
