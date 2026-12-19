export type Highlight = {
  id: string;
  title: string;
  badge: string;
  image: string;
  /** Big figure shown in place of a screenshot. Keep it short — 1–4 characters. */
  metric?: string;
  /** Small caption under the metric. */
  metricLabel?: string;
  link?: string;
};

export const highlightsData: Highlight[] = [
  {
    id: "calling-convention",
    badge: "LLVM",
    metric: "ABI",
    metricLabel: "ClangIR calling conventions",
    title: "Added preserve_none support for direct and indirect calls in ClangIR",
    image: "",
    link: "https://github.com/llvm/llvm-project/pull/250396",
  },
  {
    id: "kyverno",
    badge: "Kyverno",
    metric: "Go",
    metricLabel: "Policy controller",
    title: "Scoped background discovery to the namespace where a policy runs",
    image: "",
    link: "https://github.com/kyverno/kyverno/pull/18841",
  },
  {
    id: "sugarlabs",
    badge: "Sugar Labs",
    metric: "UI",
    metricLabel: "Music Blocks",
    title: "Batched highlight updates per frame while preserving playback transitions",
    image: "",
    link: "https://github.com/sugarlabs/musicblocks/pull/5802",
  },
  {
    id: "geotech",
    badge: "CSIR",
    metric: "16",
    metricLabel: "Borehole reports",
    title: "Modelled weak soil layers on two Tripura highways with validation grouped by borehole",
    image: "",
    link: "https://github.com/7se7en72025/nh-geotech-risk-ml",
  },
  {
    id: "speak-ai",
    badge: "Speak-AI",
    metric: "TTS",
    metricLabel: "Concurrent requests",
    title: "Prevented delayed chatbot responses from speaking over a newer conversation",
    image: "",
    link: "https://github.com/sugarlabs/speak-ai/pull/116",
  },
];
