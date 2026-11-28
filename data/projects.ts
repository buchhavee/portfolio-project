export type Mockup = "browser" | "phone";

/** A screenshot, or a browser or phone until there is one. */
export type Picture = { image: string; mockup?: never } | { mockup: Mockup; image?: never };

/** The problem, Design, Build or Result on a case page. */
export type Chapter = {
  title: string;
  text: string;
  /** An odd one out spans the full width, so one or three starts with a wide one. */
  shots: ({ color: string } & Picture)[];
  code?: string;
};

export type Project = {
  slug: string;
  title: string;
  type: string;
  year?: string;
  tech?: string[];
  /** The card's background, and the circle's until the image has loaded. */
  color: string;
  intro?: string;
  role?: string;
  /** "Spring 2026". Without it the year stands in. */
  period?: string;
  live?: string;
  code?: string;
  /** What I did, in the order shown. */
  did?: string[];
  chapters?: Chapter[];
} & Picture;

// Figma's placeholder copy, until each project has its own.
const draft = {
  intro:
    "A web app I designed and built in a school project. One or two sentences on the problem, who it is for and what I set out to achieve.",
  role: "UI design + frontend",
  did: ["UI and UX design", "Frontend development", "Animation and interaction"],
  chapters: [
    {
      title: "The problem",
      text: "What was wrong or missing, and for whom. Keep it to a short paragraph and link it to the goals from the introduction.",
      shots: [
        { color: "#dcefe1", mockup: "browser" },
        { color: "#1e2a6b", mockup: "phone" },
        { color: "#f7e4d4", mockup: "phone" },
      ],
    },
    {
      title: "Design",
      text: "Key design decisions: layout, typography, colour and interaction. Show sketches, wireframes and the final screens in the images above.",
      shots: [
        { color: "#d6e8f7", mockup: "phone" },
        { color: "#f1eec6", mockup: "phone" },
      ],
    },
    {
      title: "Build",
      text: "How I built it: stack, architecture and the trickiest part. A short code excerpt shows how I think as a frontend developer.",
      shots: [{ color: "#e6dff6", mockup: "browser" }],
      code: `export function useOrbit(seconds = 60) {
  const reduced = usePrefersReducedMotion();
  // rotate the circles around the hero text
}`,
    },
    {
      title: "Result",
      text: "What came out of it: feedback, grade, numbers or what I learned. End with links to the live site and the code.",
      shots: [
        { color: "#dcefe1", mockup: "phone" },
        { color: "#1e2a6b", mockup: "phone" },
      ],
    },
  ] satisfies Chapter[],
};

const placeholder = (number: number, color: string, mockup: Mockup): Project => ({
  ...draft,
  slug: `project-0${number}`,
  title: `Project 0${number}`,
  type: "School",
  year: "2026",
  tech: ["React", "TypeScript"],
  color,
  mockup,
});

// One per circle in the ring and card in the grid, in that order.
export const projects: Project[] = [
  {
    ...draft,
    slug: "cc-design",
    title: "C.C. Design A/S",
    type: "Website redesign",
    image: "/images/projects/cc-design.webp",
    color: "#606e77",
  },
  {
    ...draft,
    slug: "wash-world",
    title: "Wash World",
    type: "School exam, Web dev",
    year: "2026",
    tech: ["Figma"],
    image: "/images/projects/wash-world.webp",
    color: "#a0c4ff",
  },
  placeholder(3, "#dcefe1", "phone"),
  placeholder(4, "#d6e8f7", "phone"),
  placeholder(5, "#f6dfe6", "phone"),
  {
    ...draft,
    slug: "kc-wine",
    title: "Kahlenberg & Christiansen",
    type: "School exam, MMD",
    year: "2025",
    tech: ["React", "TypeScript"],
    image: "/images/projects/kc-wine.webp",
    color: "#1e2a6b",
  },
  {
    ...draft,
    slug: "appstract",
    title: "Appstract",
    type: "Internship",
    year: "2026",
    tech: ["React", "TypeScript"],
    image: "/images/projects/appstract.webp",
    color: "#f7e4d4",
  },
  placeholder(8, "#e6dff6", "phone"),
  {
    ...draft,
    slug: "9t7",
    title: "9t7",
    type: "Website redesign",
    image: "/images/projects/9t7.webp",
    color: "#424242",
  },
];

/** "School · 2026 · React, TypeScript", leaving out what is not known yet. */
export function metaLine({ type, year, tech }: Pick<Project, "type" | "year" | "tech">) {
  return [type, year, tech?.join(", ")].filter(Boolean).join(" · ");
}

/** The Details list on a case page, leaving out what is not known. Links show without https. */
export function detailRows(project: Project) {
  const link = (url?: string) => url && { value: url.replace(/^https?:\/\//, "").replace(/\/$/, ""), href: url };
  const rows: { label: string; value?: string; href?: string }[] = [
    { label: "Project", value: project.title },
    { label: "Type", value: project.type },
    { label: "Timeframe", value: project.period ?? project.year },
    { label: "Role", value: project.role },
    { label: "Live site", ...link(project.live) },
    { label: "Code", ...link(project.code) },
  ];
  return rows.filter((row): row is { label: string; value: string; href?: string } => Boolean(row.value));
}
