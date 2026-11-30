export type Mockup = "browser" | "phone";

/** A screenshot, or a browser or phone until there is one. */
export type Picture = { image: string; mockup?: never } | { mockup: Mockup; image?: never };

/** A flat app screenshot (402:874) or a wireframe (300:620). */
export type Screen = { kind: "phone" | "wireframe"; src: string; alt: string };

/** A rounded card in a gallery row. grow is its width in Figma, used as its share of the row. */
export type Card = { grow: number; fill?: string } & (
  | { screens: Screen[] }
  | { colors: [hex: string, weight: number][] }
  | Picture
);

/** One piece of a case page. The page shows them in order, after "What I did". */
export type Block =
  | { type: "text"; label: string; text: string }
  | { type: "statement"; label: string; text: string; support: string }
  | { type: "gallery"; rows: Card[][]; tall?: boolean }
  | { type: "list"; label: string; rows: string[][]; aside?: boolean }
  | { type: "decisions"; items: { title: string; text: string; fill: string; screens: Screen[] }[] }
  | { type: "swatches"; items: { name: string; hex: string; use: string }[] }
  | { type: "contrast"; sample: string; background: string; items: { color: string; caption: string }[]; note: string }
  | { type: "stats"; items: { value: string; text: string; fill?: string }[] }
  | { type: "code"; code: string }
  /** A button without href is left out, and so is the block when none has one. */
  | { type: "buttons"; items: { label: string; href?: string; primary?: boolean }[] };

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
  /** The Details list as written. Without it, the rows come from the fields above. */
  details?: { label: string; value: string; href?: string }[];
  /** The tags under Details. Without them, tech stands in. */
  tags?: string[];
  /** The slugs under "Want to see more?". Without them, the next two projects. */
  next?: string[];
  blocks?: Block[];
} & Picture;

// Figma's placeholder copy, until each project has its own.
const draft = {
  intro: "A web app I designed and built in a school project. One or two sentences on the problem, who it is for and what I set out to achieve.",
  role: "UI design + frontend",
  did: ["UI and UX design", "Frontend development", "Animation and interaction"],
  blocks: [
    {
      type: "text",
      label: "The problem",
      text: "What was wrong or missing, and for whom. Keep it to a short paragraph and link it to the goals from the introduction.",
    },
    {
      type: "gallery",
      rows: [
        [{ grow: 1, fill: "#dcefe1", mockup: "browser" }],
        [
          { grow: 1, fill: "#1e2a6b", mockup: "phone" },
          { grow: 1, fill: "#f7e4d4", mockup: "phone" },
        ],
      ],
    },
    {
      type: "text",
      label: "Design",
      text: "Key design decisions: layout, typography, colour and interaction. Show sketches, wireframes and the final screens in the images below.",
    },
    {
      type: "gallery",
      rows: [
        [
          { grow: 1, fill: "#d6e8f7", mockup: "phone" },
          { grow: 1, fill: "#f1eec6", mockup: "phone" },
        ],
      ],
    },
    {
      type: "text",
      label: "Build",
      text: "How I built it: stack, architecture and the trickiest part. A short code excerpt shows how I think as a frontend developer.",
    },
    { type: "gallery", rows: [[{ grow: 1, fill: "#e6dff6", mockup: "browser" }]] },
    {
      type: "code",
      code: `export function useOrbit(seconds = 60) {
  const reduced = usePrefersReducedMotion();
  // rotate the circles around the hero text
}`,
    },
    {
      type: "text",
      label: "Result",
      text: "What came out of it: feedback, grade, numbers or what I learned. End with links to the live site and the code.",
    },
    {
      type: "gallery",
      rows: [
        [
          { grow: 1, fill: "#dcefe1", mockup: "phone" },
          { grow: 1, fill: "#1e2a6b", mockup: "phone" },
        ],
      ],
    },
  ] satisfies Block[],
};

// Wash World's own colours. Grey is the page token, so it follows dark mode.
const ww = { mint: "#e2f4ea", green: "#06c167", ink: "#111111", grey: "var(--color-bg-muted)" };

const phone = (name: string, alt: string): Screen => ({ kind: "phone", src: `/images/projects/wash-world/${name}.png`, alt });
const wireframe = (name: string, alt: string): Screen => ({ kind: "wireframe", src: `/images/projects/wash-world/wf-${name}.png`, alt: `Wireframe: ${alt}` });

const screen = {
  homeSignedIn: phone("home-signed-in", "Wash World app home screen for a signed-in member, with the Premium membership and the shortest queue nearby"),
  homeGuest: phone("home-guest", "Wash World app home screen for a guest, showing the hall with the shortest queue nearby"),
  findHall: phone("find-hall", "Find hall screen with a search field, a map and the nearest wash halls with their queue times"),
  selectedHall: phone("selected-hall", "Hall page for Wash World Helsingør with a photo, queue time, address, opening hours and an order button"),
  prices: phone("prices", "Prices and membership screen with the subscriptions side by side and every wash step listed"),
  termsExplained: phone("terms-explained", "Bottom sheet over the prices that explains the brush wash step in one short paragraph"),
  compare: phone("compare", "Compare programmes screen with a table of the wash steps in Guld, Premium and Brilliant"),
  rewards: phone("rewards", "Rewards screen with a stamp card at 6 of 10 washes, offers and partner discounts"),
  assistance: phone("assistance", "Assistance screen with a FAQ search, popular topics and a contact support button"),
  plateRecognised: phone("plate-recognised", "Screen confirming that the number plate AB 12 345 was recognised, welcoming the member"),
  washInProgress: phone("wash-in-progress", "Wash in progress screen with a 4:12 countdown and the steps of the wash"),
  gateHelp: phone("gate-help", "Why the gate did not open screen with the common causes and what the customer can do"),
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
    year: "2026",
    tech: ["React", "TypeScript"],
    image: "/images/projects/cc-design/cover.webp",
    color: "#606e77",
  },
  {
    slug: "wash-world",
    title: "Wash World",
    type: "School exam, Web dev",
    year: "2026",
    tech: ["Figma"],
    image: "/images/projects/wash-world/cover.webp",
    color: "#a0c4ff",
    intro:
      "Wash World was my UI/UX exam project on the Web Developer education. In a group, we redesigned Wash World’s web app for its unstaffed car washes, from research and user tests to a clickable prototype. The aim is to show the queue, confirm the plate was read, and help when the gate stays shut.",
    role: "UX research, UI design, testing",
    // Team and Prototype rows wait for the real team size and link.
    details: [
      { label: "Client", value: "Wash World (school brief)" },
      { label: "Type", value: "UI/UX exam project" },
      { label: "Timeframe", value: "2026" },
      { label: "Role", value: "UX research, UI design, testing" },
    ],
    tags: ["User research", "Journey mapping", "Wireframing", "Prototyping", "Usability testing"],
    did: [
      "Research and analysis",
      "Information architecture and user flows",
      "UI design and prototyping",
      "Usability testing and iteration",
    ],
    next: ["kc-wine", "appstract"],
    blocks: [
      {
        type: "gallery",
        rows: [
          [
            { grow: 680, fill: ww.mint, screens: [screen.homeSignedIn, screen.homeGuest] },
            { grow: 332, fill: ww.grey, screens: [screen.findHall] },
            { grow: 332, fill: ww.green, screens: [screen.selectedHall] },
          ],
          [
            {
              grow: 164,
              colors: [
                ["#06c167", 196],
                ["#0ce578", 84],
                ["#000000", 112],
                ["#e5e5e5", 84],
                ["#ff6b06", 84],
              ],
            },
            { grow: 332, fill: ww.grey, screens: [screen.prices] },
            { grow: 516, fill: ww.ink, screens: [screen.plateRecognised, screen.washInProgress] },
            { grow: 332, fill: ww.mint, screens: [screen.gateHelp] },
          ],
        ],
      },
      {
        type: "text",
        label: "Research",
        text: "We started with desk research, observation at a wash hall, interviews, a survey and a heuristic review of the current website. Across all five methods the same gap showed up: customers lack overview and reassurance, especially when there is a queue, doubt or an error at the gate.",
      },
      {
        type: "list",
        label: "Key insights",
        rows: [
          ["01", "Queue first", "Customers want queue time, opening hours and their membership status before they drive to the hall."],
          ["02", "Silent uncertainty", "When the gate stays shut, new and regular customers get unsure, and they rarely ask for help."],
          ["03", "A chore, not a hobby", "Washing the car is a practical task. People want to save time and get through it without friction."],
        ],
      },
      {
        type: "list",
        label: "Customer journey",
        aside: true,
        rows: [
          ["Before", "No idea how long the queue is, or if the hall is open.", "Live queue and opening hours on Home"],
          ["Arrival", "The gate stays shut and nobody says whether the plate was read.", "Plate confirmed in the app, with help if the gate stays shut"],
          ["The wash", "Programmes are hard to compare and the prep steps are easy to forget.", "Programmes side by side, every step explained"],
          ["After", "Membership, payments and help are hard to find.", "Membership and Assistance get their own tabs"],
        ],
      },
      {
        type: "statement",
        label: "Defining the problem",
        text: "How might we help new and experienced customers through the car wash, so they feel safer, better informed and faster at serving themselves?",
        support:
          "Personas, a customer journey map and a service blueprint showed where things break. We narrowed it all down to one core task that every feature had to support.",
      },
      {
        type: "text",
        label: "Information architecture",
        text: "From the user stories we prioritised quick wins and grouped everything into five tabs: Home, Find hall, Prices & membership, Rewards and Assistance. Wireframes and wireflows let us test the structure before any visual design.",
      },
      {
        type: "gallery",
        tall: true,
        rows: [
          [
            {
              grow: 680,
              fill: ww.grey,
              screens: [
                wireframe("home", "home screen with the live queue nearby, favourite halls and reminders"),
                wireframe("find-hall", "find hall screen with a search field, a map and nearby halls"),
              ],
            },
            { grow: 332, fill: ww.grey, screens: [wireframe("sign-in", "sign in screen with email, password and a guest option")] },
            { grow: 332, fill: ww.grey, screens: [wireframe("rewards", "rewards screen with a stamp card, offers and partner discounts")] },
          ],
          [
            { grow: 332, fill: ww.grey, screens: [wireframe("assistance", "assistance screen with popular topics, FAQ and contact support")] },
            {
              grow: 680,
              fill: ww.grey,
              screens: [
                wireframe("prices", "membership screen with prices, wash programmes and benefits"),
                wireframe("prices-guest", "prices and membership screen for a guest, with subscription and single wash tabs"),
              ],
            },
            { grow: 332, fill: ww.grey, screens: [wireframe("wash", "wash in progress screen with the steps, a timer and an emergency stop")] },
          ],
        ],
      },
      {
        type: "text",
        label: "Design",
        text: "Each key screen answers the one question a customer has at that moment. Three decisions shaped the app.",
      },
      {
        type: "decisions",
        items: [
          {
            title: "Live queue on the home screen",
            text: "Home opens with the hall that has the shortest wait right now and warns when the nearest hall is busy, so customers decide before they drive.",
            fill: ww.mint,
            screens: [screen.homeGuest, screen.findHall],
          },
          {
            title: "Help at the gate",
            text: "The app confirms as soon as the plate is read. If the gate stays shut, a short guided flow explains why and offers assistance, instead of leaving people waiting in the car.",
            fill: ww.ink,
            screens: [screen.plateRecognised, screen.gateHelp],
          },
          {
            title: "Prices in plain language",
            text: "Wash programmes sit side by side, and every step, such as underbody wash, can be tapped for a one-line explanation.",
            fill: ww.grey,
            screens: [screen.prices, screen.termsExplained],
          },
        ],
      },
      {
        type: "text",
        label: "Visual design",
        text: "We followed Wash World’s design guide: brand green as the signature, white backgrounds and black text, with orange saved for campaigns. White text on green fails WCAG AA, so every button uses black text on green.",
      },
      {
        type: "swatches",
        items: [
          { name: "Brand green", hex: "#06C167", use: "Buttons, active states, signage" },
          { name: "Green on black", hex: "#0CE578", use: "Lighter green for dark surfaces" },
          { name: "Solid black", hex: "#000000", use: "Text and icons" },
          { name: "Solid white", hex: "#FFFFFF", use: "Main background" },
          { name: "Splash", hex: "#FF6B06", use: "Campaigns only" },
        ],
      },
      {
        type: "contrast",
        sample: "BESTIL VASK",
        background: ww.green,
        items: [
          { color: "#000000", caption: "Black on green · passes WCAG AA" },
          { color: "#ffffff", caption: "White on green · fails WCAG AA" },
        ],
        note: "Type: Gilroy Extra Bold for headings and Gilroy Light for body text, on an 8 px spacing grid.",
      },
      {
        type: "text",
        label: "Testing and iteration",
        text: "We ran two rounds of think-aloud tests with five participants each, plus a guerrilla test and a BERT survey. The biggest problem in round one: buying a single wash as a guest.",
      },
      {
        type: "stats",
        items: [
          { value: "1/5", text: "could buy a single wash as a guest in the first test. Most looked for it on Home or on the hall page." },
          {
            value: "5/5",
            text: "found their way to ordering in the second test, after we added an “Order wash” button to Home and the hall page.",
            fill: ww.green,
          },
          { value: "Next", text: "Finding what a single wash programme includes was still hard. Next step: link programme details from the order flow." },
        ],
      },
      {
        type: "gallery",
        rows: [
          [
            { grow: 336, fill: ww.grey, screens: [screen.compare] },
            { grow: 336, fill: ww.mint, screens: [screen.rewards] },
            { grow: 336, fill: ww.ink, screens: [screen.assistance] },
            { grow: 336, fill: ww.green, screens: [screen.homeSignedIn] },
          ],
        ],
      },
      {
        type: "text",
        label: "Reflection",
        text: "The project taught me a lot. My teammates were fully committed to the work, which made the whole process much easier.",
      },
      // Hidden until the prototype link is in.
      { type: "buttons", items: [{ label: "View prototype", primary: true }] },
    ],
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
    image: "/images/projects/kc-wine/cover.webp",
    color: "#1e2a6b",
  },
  {
    ...draft,
    slug: "appstract",
    title: "Appstract",
    type: "Internship",
    year: "2026",
    tech: ["React", "TypeScript"],
    image: "/images/projects/appstract/cover.webp",
    color: "#f7e4d4",
  },
  placeholder(8, "#e6dff6", "phone"),
  {
    ...draft,
    slug: "9tseven",
    title: "9tseven",
    type: "School exam, MMD",
    year: "2026",
    tech: ["React", "TypeScript"],
    image: "/images/projects/9tseven/cover.webp",
    color: "#424242",
  },
];

/** "School · 2026 · React, TypeScript", leaving out what is not known yet. */
export function metaLine({ type, year, tech }: Pick<Project, "type" | "year" | "tech">) {
  return [type, year, tech?.join(", ")].filter(Boolean).join(" · ");
}

/** The Details list on a case page, leaving out what is not known. Links show without https. */
export function detailRows(project: Project) {
  if (project.details) return project.details;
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
