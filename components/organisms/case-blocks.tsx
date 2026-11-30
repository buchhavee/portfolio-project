import type { ReactNode } from "react";
import { FlapText } from "@/components/atoms/flap-text";
import { CaseDecisions, CaseGallery } from "@/components/organisms/case-gallery";
import type { Block } from "@/data/projects";

// Text sits in the column the Details use, pictures go nearly edge to edge.
const column = "px-4 md:px-6 xl:px-28";
const wide = "px-4 pt-4 md:px-6";
const label = "text-body-sm text-text-secondary";
// Figma's Button (6:31): a pill, primary in the accent colour, secondary as an outline.
const pill = "flex items-center justify-center rounded-full border px-6 py-3 text-body-strong";

function Chapter({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className={`flex flex-col gap-4 pt-16 pb-6 lg:gap-8 lg:pt-40 lg:pb-12 ${column}`}>
      <h2 className={label}>{title}</h2>
      {children}
    </section>
  );
}

function CaseBlock({ block }: { block: Block }) {
  switch (block.type) {
    case "text":
      return (
        <Chapter title={block.label}>
          <p className="max-w-192 text-h3">{block.text}</p>
        </Chapter>
      );

    case "statement":
      return (
        <Chapter title={block.label}>
          <p className="max-w-275 text-h2 md:text-h1">{block.text}</p>
          <p className="max-w-160 text-body-l text-text-secondary">{block.support}</p>
        </Chapter>
      );

    case "gallery":
      return <CaseGallery rows={block.rows} tall={block.tall} />;

    case "decisions":
      return <CaseDecisions items={block.items} />;

    case "list":
      return (
        // A list right after a list keeps Figma's larger gap.
        <section data-list className={`pt-4 pb-6 lg:pb-16 lg:[[data-list]+&]:pt-12 ${column}`}>
          <h3 className={`pb-8 ${label}`}>{block.label}</h3>
          <ul>
            {block.rows.map(([first, title, body]) => (
              <li key={first} className="flex flex-col gap-2 border-t border-border-default py-7 last:border-b lg:flex-row lg:gap-12">
                <span className={`lg:w-50 lg:shrink-0 ${label}`}>{first}</span>
                <span className={`text-h3 lg:shrink-0 ${block.aside ? "lg:w-160" : "lg:w-90"}`}>{title}</span>
                <span className={`lg:flex-1 ${block.aside ? "text-body-sm lg:text-right" : "text-body text-text-secondary"}`}>{body}</span>
              </li>
            ))}
          </ul>
        </section>
      );

    case "swatches":
      return (
        <div className={wide}>
          {/* Scrolls sideways on its own below lg, so it can take keyboard focus. */}
          <ul tabIndex={0} aria-label="Colours" className="flex gap-4 overflow-x-auto lg:grid lg:grid-cols-5 lg:overflow-visible">
            {block.items.map((swatch) => (
              <li key={swatch.hex} className="w-60 shrink-0 overflow-hidden rounded-xl bg-bg-muted lg:w-auto">
                <div
                  style={{ backgroundColor: swatch.hex }}
                  className={`h-50 ${swatch.hex.toLowerCase() === "#ffffff" ? "border border-black/6" : ""}`}
                />
                <div className="flex flex-col gap-1 px-6 pt-5 pb-6">
                  <p className="text-body-strong">{swatch.name}</p>
                  <p className={label}>
                    {swatch.hex} · {swatch.use}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      );

    case "contrast":
      return (
        <div className={`flex flex-col gap-4 ${wide}`}>
          <div className="grid gap-4 md:grid-cols-2">
            {block.items.map((item) => (
              <figure key={item.color} className="flex h-90 flex-col items-center justify-center gap-6 rounded-xl bg-bg-muted">
                {/* A sample of the brand's button, not a button. The caption says what it shows. */}
                <span
                  aria-hidden
                  style={{ backgroundColor: block.background, color: item.color }}
                  className="px-10 py-5 text-[28px] font-extrabold tracking-[0.02em]"
                >
                  {block.sample}
                </span>
                <figcaption className="text-body text-text-secondary">{item.caption}</figcaption>
              </figure>
            ))}
          </div>
          <p className={label}>{block.note}</p>
        </div>
      );

    case "stats":
      return (
        <div className={`grid gap-4 md:grid-cols-3 ${wide}`}>
          {block.items.map((stat) => (
            <div
              key={stat.value}
              // On a fixed fill the text stays black in dark mode too.
              style={{ backgroundColor: stat.fill }}
              className={`flex flex-col gap-6 rounded-xl p-10 ${stat.fill ? "text-black" : "bg-bg-muted"}`}
            >
              <p className="text-h1 lg:text-display-l">{stat.value}</p>
              <p className={`max-w-90 text-body ${stat.fill ? "" : "text-text-secondary"}`}>{stat.text}</p>
            </div>
          ))}
        </div>
      );

    case "code":
      return (
        <div className={wide}>
          <pre tabIndex={0} className="overflow-x-auto rounded-lg bg-bg-inverse p-5 font-mono text-code text-text-inverse md:p-8">
            <code>{block.code}</code>
          </pre>
        </div>
      );

    case "buttons": {
      const items = block.items.filter((item) => item.href);
      if (!items.length) return null;
      return (
        <div className={`-mt-4 flex flex-col gap-3 md:flex-row ${column}`}>
          {items.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className={`${pill} ${item.primary ? "border-accent-default bg-accent-default text-text-on-accent" : "border-border-default bg-bg-surface"}`}
            >
              <FlapText text={item.label} />
            </a>
          ))}
        </div>
      );
    }
  }
}

/** A case page's content after "What I did", block by block. */
export function CaseBlocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="pb-16 lg:pb-40">
      {blocks.map((block, i) => (
        <CaseBlock key={i} block={block} />
      ))}
    </div>
  );
}
