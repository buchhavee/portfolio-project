import { FlapText } from "@/components/atoms/flap-text";
import { Shot } from "@/components/molecules/shot";
import type { Project } from "@/data/projects";

// Figma's Button (6:31): a pill, primary in the accent colour, secondary as an outline.
const pill = "flex items-center justify-center rounded-full border px-6 py-3 text-body-strong";

/** The problem, Design, Build and Result on a case page (Figma 17:695, mobile 17:889 to 17:911). */
export function CaseChapters({ project }: { project: Project }) {
  const { chapters = [], live, code } = project;

  return (
    <div className="mx-auto flex max-w-[calc(990px+3rem)] flex-col px-4 pb-6 md:gap-24 md:px-6 md:pb-40">
      {chapters.map((chapter, i) => (
        <section key={chapter.title} className="flex flex-col gap-4 py-6 md:gap-6 md:py-0">
          <div className="grid gap-4 md:grid-cols-2 md:gap-6">
            {chapter.shots.map((shot, j) => (
              <Shot
                key={j}
                shot={shot}
                className={chapter.shots.length % 2 && j === 0 ? "h-70 md:col-span-2 md:h-auto md:aspect-[990/620]" : "aspect-square"}
              />
            ))}
          </div>
          {chapter.code && (
            <pre className="overflow-x-auto rounded-lg bg-bg-inverse p-5 font-mono text-code text-text-inverse md:p-8">
              <code>{chapter.code}</code>
            </pre>
          )}
          <div className="flex flex-col gap-4 md:flex-row md:gap-12 md:pt-18">
            <h2 className="text-body-strong md:w-59 md:shrink-0">{chapter.title}</h2>
            <p className="text-body">{chapter.text}</p>
          </div>
          {i === chapters.length - 1 && (live || code) && (
            <div className="mt-4 flex flex-col gap-3 md:mt-0 md:flex-row md:pl-71">
              {live && (
                <a href={live} target="_blank" rel="noreferrer" className={`${pill} border-accent-default bg-accent-default text-text-on-accent`}>
                  <FlapText text="View live site" />
                </a>
              )}
              {code && (
                <a href={code} target="_blank" rel="noreferrer" className={`${pill} border-border-default bg-bg-surface`}>
                  <FlapText text="View code on GitHub" />
                </a>
              )}
            </div>
          )}
        </section>
      ))}
    </div>
  );
}
