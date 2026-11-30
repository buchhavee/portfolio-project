import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { detailRows, metaLine, projects } from "./projects.ts";

test("nine projects, one per circle and card", () => {
  assert.equal(projects.length, 9);
  assert.equal(new Set(projects.map((p) => p.slug)).size, 9);
});

test("each project has an image or a mockup, never both", () => {
  for (const p of projects) assert.ok(Boolean(p.image) !== Boolean(p.mockup), p.slug);
});

test("the meta line joins what is known", () => {
  assert.equal(metaLine({ type: "School", year: "2026", tech: ["React", "TypeScript"] }), "School · 2026 · React, TypeScript");
  assert.equal(metaLine({ type: "Website redesign" }), "Website redesign");
});

test("detail rows leave out what is not known", () => {
  const rows = detailRows({ slug: "x", title: "Wash World", type: "School exam, Web dev", year: "2026", color: "#000", mockup: "phone" });
  assert.deepEqual(rows.map((r) => r.label), ["Project", "Type", "Timeframe"]);
  assert.equal(rows[2].value, "2026");
});

test("a period wins over the year, and links show without https", () => {
  const rows = detailRows({ slug: "x", title: "T", type: "School", year: "2026", period: "Spring 2026", role: "UI design + frontend", live: "https://project01.vercel.app/", code: "https://github.com/mads/project01", color: "#000", mockup: "phone" });
  assert.deepEqual(rows.map((r) => [r.label, r.value, r.href]), [
    ["Project", "T", undefined],
    ["Type", "School", undefined],
    ["Timeframe", "Spring 2026", undefined],
    ["Role", "UI design + frontend", undefined],
    ["Live site", "project01.vercel.app", "https://project01.vercel.app/"],
    ["Code", "github.com/mads/project01", "https://github.com/mads/project01"],
  ]);
});

test("every project has an intro and a list of what I did", () => {
  for (const p of projects) assert.ok(p.intro && p.did?.length, p.slug);
});

/** Every picture a project shows: the card image, and the screens and images in its blocks. */
function pictures(project) {
  const cards = (project.blocks ?? []).flatMap((b) => (b.type === "gallery" ? b.rows.flat() : []));
  const decisions = (project.blocks ?? []).flatMap((b) => (b.type === "decisions" ? b.items : []));
  const screens = [...cards, ...decisions].flatMap((c) => c.screens ?? []);
  const images = [project.image, ...cards.map((c) => c.image)].filter(Boolean);
  return { screens, images };
}

test("every picture in the data exists in public and has alt text", () => {
  for (const p of projects) {
    const { screens, images } = pictures(p);
    for (const src of [...images, ...screens.map((s) => s.src)]) {
      assert.match(src, new RegExp(`^/images/projects/${p.slug}/`), `${p.slug}: ${src} is outside its folder`);
      assert.ok(existsSync(`public${src}`), `${p.slug}: ${src} is missing`);
    }
    for (const s of screens) assert.ok(s.alt.trim().length > 10, `${p.slug}: ${s.src} needs alt text`);
  }
});

const washWorld = projects.find((p) => p.slug === "wash-world");

test("explicit details win over the derived rows", () => {
  assert.deepEqual(detailRows(washWorld).map((r) => [r.label, r.value]), [
    ["Client", "Wash World (school brief)"],
    ["Type", "UI/UX exam project"],
    ["Timeframe", "2026"],
    ["Role", "UX research, UI design, testing"],
  ]);
});

test("next points at other real projects", () => {
  const slugs = new Set(projects.map((p) => p.slug));
  for (const p of projects) for (const slug of p.next ?? []) assert.ok(slugs.has(slug) && slug !== p.slug, `${p.slug} → ${slug}`);
  assert.deepEqual(washWorld.next, ["kc-wine", "appstract"]);
});
