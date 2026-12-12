export type ProjectStatus = "live" | "in-progress" | "coming-soon";

export type Project = {
  title: string;
  description: string;
  href: string;
  status: ProjectStatus;
  /** Bold emoji glyph shown on the cabinet screen. */
  emoji: string;
  /** Neon accent color (hex) used for glow, border and CTA. */
  accent: string;
};

// To add a new project: add an entry here AND a matching rewrite in vercel.json.
// The `href` must match the rewrite `source` subpath.
// NOTE: keep this list in sync with the rewrites in vercel.json — every `href`
// here must have a corresponding rewrite there, and vice versa.
export const projects: Project[] = [
  {
    title: "Google Form Extravaganza",
    description:
      "Friend-group prediction pools, scored live off the Google Form responses: standings, pot leaders, how the room split on every question, and a model that filled out the same form.",
    href: "/extravaganza",
    status: "live",
    emoji: "📝",
    accent: "#ff9f45",
  },
  {
    title: "Can Tre Beat Vegas",
    description:
      "Model picks vs. the bookies — daily MLB Elo predictions with simulated scores, playoff futures, a graded track record; club Elo ratings and Opta-style final-table forecasts (title / UCL / UEL / relegation odds) for Europe's top 5 football leagues; and a college football Elo with a weekly top 25, expected wins, bowl and conference-title odds, and graded picks.",
    href: "/vegas",
    status: "live",
    emoji: "🎰",
    accent: "#3ddc84",
  },
  {
    title: "Policy y Peaches Model Hub",
    description:
      "Trump approval comparisons, Senate race trackers with market odds, and a Senate control simulation.",
    href: "/election",
    status: "live",
    emoji: "🗳️",
    accent: "#4da3ff",
  },
  {
    title: "Who's Yur GOAT",
    description: "NBA GOAT head-to-head voting.",
    href: "/goat",
    status: "live",
    emoji: "🐐",
    accent: "#ffd23f",
  },
  {
    title: "World Cup 2026",
    description: "Match & ticket tracker.",
    href: "/worldcup",
    status: "live",
    emoji: "⚽",
    accent: "#c66bff",
  },
  {
    title: "AI Model Tracker",
    description:
      "Which AI models sit in the top tier for coding, writing, everyday use and agent work, with uncertainty instead of a 1-to-N ranking. Newest release vs. its predecessor, cost, and how the frontier moved. Refreshed nightly from Arena, Epoch AI and OpenRouter.",
    href: "/ai",
    status: "in-progress",
    emoji: "🤖",
    accent: "#2ec4b6",
  },
  {
    title: "Crime Maps",
    description:
      "Street-level crime heat maps for Charlotte & Raleigh — per-capita hotspots, 3-year time slider, live 911 feed.",
    href: "https://tre-crime-maps.streamlit.app",
    status: "live",
    emoji: "🗺️",
    accent: "#ff4d6d",
  },
];
