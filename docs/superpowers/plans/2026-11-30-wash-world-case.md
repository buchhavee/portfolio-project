# Wash World Case (trin 1) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A static, responsive Wash World case page at `/projects/wash-world`, built from data blocks that every project uses.

**Architecture:** `Project.blocks` is a flat list of typed blocks in `data/projects.ts`. `CaseBlocks` (server component) renders each block type and replaces `CaseChapters`. Phone screens and wireframes are one small `Screen` component on `next/image`. Placeholder projects move to the same blocks.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript, Tailwind 4 (tokens in `app/globals.css`), `node --test` for data tests.

**Spec:** `docs/superpowers/specs/2026-11-30-wash-world-case-design.md` (copy: the user's brief "Wash World case page", sections 2.2–2.12; Figma `NEl3WNAwp0tCOAmPVdknAo` node `54:802`).

## Global Constraints

- English copy, word for word from the brief. Every screen/wireframe has an English `alt` describing the screen.
- Cover, ProjectCover, CoverLayer and the circle/card transition are untouched.
- The route stays `/projects/[slug]`.
- Images go in `public/images/projects/<slug>/`.
- Use tokens where they exist: `text-h1/h2/h3/body-l/body/body-strong/body-sm/display-l`, `bg-bg-muted`, `border-border-default`, `text-text-secondary`, `rounded-xl` (28px).
- Wash World colours live in the data file only: mint `#e2f4ea`, green `#06c167`, ink `#111111`. Grey cards use `var(--color-bg-muted)`.
- Do not touch the user's uncommitted work: `lib/orbit.ts`, `lib/orbit.test.mjs`, `lib/scroll.ts`, `hooks/use-orbit.ts`, `app/globals.css`. The user's hunks in `data/projects.ts` (cc-design year/tech, 9tseven slug/title/type/year/tech, one-line intro) must be kept.
- No commits until the user asks. Never run `next build` beside the user's dev server.

## Review Focus

- At 390 px, a card with two phones (440 px high) must fit without horizontal scroll. Task 4 checks `scrollWidth` at 390.
- In dark mode, text on fixed fills (the green 5/5 stat) must stay black, and grey cards must follow the token. Task 4 includes a dark screenshot.
- A button without `href` must render nothing, so there is no empty `<a>` (Wash World's "View prototype"). Task 4 counts `a:not([href])` = 0.
- After the image move, the cover transition must still grow the Wash World image (CoverLayer reads `project.image`). Task 4 clicks the card on `/`.
- Focus must be visible on the pills and the Details links when tabbing. Task 4 includes a focus screenshot.

---

### Task 1: Images into per-project folders + Wash World screens

**Files:**
- Move: `public/images/projects/{cc-design,wash-world,kc-wine,appstract}.webp` → `public/images/projects/<slug>/cover.webp`, and `9t7.webp` → `9tseven/cover.webp` (use `git mv`)
- Create: `public/images/projects/wash-world/*.png`, copied from the scratchpad `assets/` folder (already downloaded from Figma at 3x): `home-signed-in, home-guest, find-hall, selected-hall, prices, terms-explained, compare, rewards, assistance, plate-recognised, wash-in-progress, gate-help` (1206×2622) and `wf-home, wf-find-hall, wf-sign-in, wf-rewards, wf-assistance, wf-prices, wf-prices-guest, wf-wash` (900×1860)
- Modify: `data/projects.ts`, only the five `image:` paths
- Test: `data/projects.test.mjs`

- [ ] **Step 1: Write the failing test** `"every picture in the data exists in public and has alt text"`. It walks each project's `image` and, in `blocks`, every `screens[].src` (gallery cards and decisions) and card `image`, and asserts `existsSync("public" + src)`. Screens also need `alt.trim().length > 10`.
- [ ] **Step 2:** Run `node --test data/` and expect FAIL (old paths missing after the move, or before it, the new ones).
- [ ] **Step 3:** Move the files, copy the PNGs and update the five paths.
- [ ] **Step 4:** Run `node --test data/` and expect PASS for this test.

### Task 2: Block types, Project fields and Wash World content

**Files:**
- Modify: `data/projects.ts`
- Test: `data/projects.test.mjs`

**Interfaces (Produces):**

```ts
export type Screen = { kind: "phone" | "wireframe"; src: string; alt: string };
/** grow: the card's width in Figma, used as its flex weight on wide screens. */
export type Card = { grow: number; fill?: string } & ({ screens: Screen[] } | { colors: [hex: string, weight: number][] } | Picture);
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
  | { type: "buttons"; items: { label: string; href?: string; primary?: boolean }[] };
// Project gains: details?: { label: string; value: string; href?: string }[]; tags?: string[]; next?: string[]; blocks?: Block[]
// Project loses: chapters, and the Chapter type.
// detailRows(project) returns project.details when set, else the current derived rows.
```

- [ ] **Step 1: Write the failing tests.**
  - `"explicit details win"`: `detailRows(ww).map(r => r.label)` deepEquals `["Client", "Type", "Timeframe", "Role"]`, with values `"Wash World (school brief)"`, `"UI/UX exam project"`, `"2026"`, `"UX research, UI design, testing"`.
  - `"next points at other real projects"`: each slug in every `next` exists in `projects` and isn't the project's own.
  - `"wash world comes before kc-wine and appstract"`: `ww.next` deepEquals `["kc-wine", "appstract"]`.
- [ ] **Step 2:** Run `node --test data/` and expect FAIL.
- [ ] **Step 3: Implement the types and Wash World's content.**
  - Wash World gets `intro`, `role`, `did` (4 items), `details`, `tags` (5 methods) and `next`, word for word from the brief §2.2–2.3.
  - Its `blocks`, in order:
    1. gallery (screens §2.4: row 1 grow 680/332/332, row 2 grow 164 colours `[["#06c167",196],["#0ce578",84],["#000000",112],["#e5e5e5",84],["#ff6b06",84]]`/332/516/332)
    2. text "Research"
    3. list "Key insights"
    4. list "Customer journey" with `aside: true`
    5. statement "Defining the problem"
    6. text "Information architecture"
    7. gallery `tall` (wireframes §2.7: 680/332/332 then 332/680/332, all grey)
    8. text "Design"
    9. decisions
    10. text "Visual design"
    11. swatches
    12. contrast (`sample: "BESTIL VASK"`, `background: "#06c167"`, items `#000000` / `#ffffff` with the two captions, and the Gilroy note)
    13. text "Testing and iteration"
    14. stats (5/5 has `fill: green`)
    15. gallery (4 × grow 336: compare grey, rewards mint, assistance ink, home-signed-in green)
    16. text "Reflection"
    17. buttons `[{ label: "View prototype", primary: true }]` with no href yet
  - Gallery fills follow the brief §2.4/2.10.
  - `draft.chapters` becomes `draft.blocks`: per old chapter one `text` (title → label) plus one `gallery`. An odd count means the first card gets its own row. Build's `code` becomes a `code` block.
- [ ] **Step 4:** Run `node --test data/` and expect all PASS, including the existing tests.

### Task 3: Components

**Files:**
- Create: `components/molecules/screen.tsx` exports `Screen({ screen, className? })`.
  - It is a wrapper with `relative h-[82%] overflow-hidden`.
  - Phone: `aspect-[402/874] rounded-[10.95%/5.03%] shadow-[0_24px_48px_-8px_rgb(0_0_0/0.12)]`, plus an `after:` inset 1px ring `black/8` over the image.
  - Wireframe: `h-[80%] aspect-[300/620] rounded-[12%/5.8%] shadow-[0_16px_40px_-8px_rgb(0_0_0/0.08)]`.
  - Image: `next/image` `fill`, `object-cover object-top`, `sizes="(min-width: 1024px) 240px, 180px"`.
- Create: `components/organisms/case-gallery.tsx` exports `CaseGallery({ rows, tall })` and `CaseDecisions({ items })`.
- Create: `components/organisms/case-blocks.tsx` exports `CaseBlocks({ blocks })`, a switch on `type`. The small blocks (text, statement, list, swatches, contrast, stats, code, buttons) are inline in this file.
- Modify: `components/molecules/shot.tsx`. Its prop type becomes `{ color: string } & Picture`, since `Chapter` is gone.
- Modify: `components/organisms/case-details.tsx`. Tags are `project.tags ?? project.tech`.
- Modify: `components/organisms/case-more.tsx`. It uses `project.next` mapped to projects, else the next two.
- Modify: `app/projects/[slug]/page.tsx`. Replace `CaseChapters` with `{project.blocks && <CaseBlocks blocks={project.blocks} />}`.
- Delete: `components/organisms/case-chapters.tsx`. Move its `pill` classes and `FlapText` link into the `buttons` block.

**Layout values (desktop 1440, from Figma):**
- **Text-column blocks** (text, statement, list, buttons): `px-4 md:px-6 xl:px-28`.
- **Galleries, decisions, swatches, contrast, stats, code:** `px-4 md:px-6`, gaps `gap-4`.
- **text:**
  - Padding `pt-16 lg:pt-40 pb-6 lg:pb-16`, label `text-body-sm text-text-secondary`.
  - Gap `gap-4 lg:gap-8`.
  - Text `text-h3 max-w-192`.
- **statement:**
  - Same frame as text.
  - `text-h2 md:text-h1 max-w-275`.
  - Support `mt-8 text-body-l text-text-secondary max-w-160`.
- **list:**
  - Label `pb-8`.
  - Rows `border-t last:border-b border-border-default py-7`, `lg:flex lg:gap-12`, stacked below lg.
  - Col 1 `lg:w-50 text-body-sm text-text-secondary`.
  - Col 2 `text-h3`, `lg:w-90`, or `lg:w-160` when `aside`.
  - Col 3 `lg:flex-1`: `text-body text-text-secondary`, or when `aside`: `text-body-sm lg:text-right`.
  - Spacing: a list ends with `pb-16`. A list right after a list gets `lg:pt-12`, so the gap is ~112 like Figma.
- **gallery:**
  - Rows `flex flex-col gap-4`. From lg each row is `flex gap-4` with `style={{ flexGrow: grow, flexBasis: 0 }}`.
  - Below lg it is `grid md:grid-cols-2 grid-flow-row-dense`. A card with 2+ screens or colours spans 2.
  - Card `rounded-xl overflow-hidden flex items-center justify-center gap-6`, `h-110 lg:h-140`, or `lg:h-150` when `tall`. Fill goes on `style.backgroundColor`.
  - The colours card is a `flex` of colour divs, `flex-row h-30` below lg and `lg:flex-col lg:h-140` with `flexGrow: weight`.
  - Picture cards render `<Shot>`.
- **decisions:**
  - `flex flex-col gap-12 lg:gap-24`.
  - Each item: `lg:flex lg:items-center lg:gap-16 lg:pl-22`.
  - Text: `lg:w-100`, `text-h2` title, `mt-4 text-body text-text-secondary`.
  - Card: `lg:flex-1 lg:max-w-210 h-110 lg:h-160`.
  - Screens inside are 520/640 = `h-[81%]`.
  - No number above the title (Figma has none).
- **swatches:**
  - `flex gap-4 overflow-x-auto lg:grid lg:grid-cols-5 lg:overflow-visible`, items `w-60 shrink-0 lg:w-auto`.
  - Card `rounded-xl bg-bg-muted overflow-hidden`, colour `h-50`. `#ffffff` gets `border border-black/6`.
  - Meta `px-6 pt-5 pb-6`: name `text-body-strong`, then ``{hex} · {use}`` in `text-body-sm text-text-secondary`.
- **contrast:**
  - `grid md:grid-cols-2 gap-4`, cards `h-90 rounded-xl bg-bg-muted flex flex-col items-center justify-center gap-6`.
  - Sample `px-10 py-5 text-[28px] font-extrabold tracking-[0.02em]`, background and text colour via `style`.
  - Caption `text-body text-text-secondary`. Note `text-body-sm text-text-secondary`.
- **stats:**
  - `grid md:grid-cols-3 gap-4`, card `rounded-xl p-10 flex flex-col gap-6`, `bg-bg-muted` unless `fill`.
  - Value `text-h1 lg:text-display-l`.
  - Text `text-body max-w-90`, `text-text-secondary`. With `fill`, value and text are `text-black`.
- **buttons:** keep items with `href` and render nothing if none are left. `pt-8 pb-16 lg:pb-40`. Primary = the accent pill, others = the outline pill. Links are external (`target="_blank" rel="noreferrer"`).
- **code:** the existing `<pre>` from CaseChapters, in gallery padding.

- [ ] **Step 1:** Write `Screen`, `CaseGallery` + `CaseDecisions` and `CaseBlocks`. Update Shot, CaseDetails, CaseMore and the page. Delete CaseChapters.
- [ ] **Step 2:** Run `npx tsc --noEmit` and expect no errors. Run `npx eslint app components data lib hooks` and expect no errors. Run `node --test` and expect only the user's known orbit failure, if any (compare with `git stash`-free baseline: `node --test lib/` before Task 1).

### Task 4: Check in the browser

- [ ] **Step 1:** If `lsof -i :3000` shows the user's dev server, test on a scratch copy (`rsync` the tree without `.next` and `node_modules`, `cp -Rc node_modules`, `next dev --port 3100`). Otherwise run `next dev --port 3100` in place.
- [ ] **Step 2:** In headless Chrome at 1440 and 390 on `/projects/wash-world`: take full-page screenshots and compare them with Figma 54:802 (coveret undtaget). Check `document.documentElement.scrollWidth === innerWidth`. Check `document.querySelectorAll("a:not([href])").length === 0`. Check that every `img` has `complete && naturalWidth > 0`.
- [ ] **Step 3:** Run the Review Focus checks: a dark-mode screenshot (`data-theme="dark"`), a focus screenshot after tabbing to the Details/pill links, `/` → click the Wash World card → the cover lands with the image, and `/projects/project-03` still renders its blocks.
- [ ] **Step 4:** Run Lighthouse accessibility (`npx lighthouse … --only-categories=accessibility,performance`) and expect a11y ≥ 95 and CLS ≈ 0. If `npx lighthouse` can't be fetched, say so.
