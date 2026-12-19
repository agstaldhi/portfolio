import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ExternalLink, Github, Pause, Play } from "lucide-react";
import { projects, type Project } from "@/data/projects";
import { useT } from "@/i18n/context";
import { useExperience } from "@/hooks/experienceContext";
import { RevealWeave } from "@/components/layout/RevealWeave";
import { cn } from "@/lib/cn";

type ProjectFilter = "all" | Project["kind"];

function ProjectMarqueeCard({
  project,
  decorativeCopy = false,
}: {
  project: Project;
  decorativeCopy?: boolean;
}) {
  const { t, pick } = useT();
  const img = project.images[0];
  const tabIndex = decorativeCopy ? -1 : undefined;

  return (
    <article
      className="group w-[280px] sm:w-[370px] lg:w-[430px] shrink-0 flex flex-col justify-between rounded-[6px] border border-[var(--line)] bg-[var(--bg-elevated)] hover:border-[var(--accent)] transition-colors duration-300 overflow-hidden"
    >
      <div>
        {/* Crisp uncropped screenshot frame */}
        <Link
          to={`/karya/${project.slug}`}
          tabIndex={tabIndex}
          className="block border-b border-[var(--line)] bg-[#0A0C12] p-3"
        >
          {img && (
            <img
              src={img.src}
              alt={decorativeCopy ? "" : pick(img.alt)}
              width={img.width}
              height={img.height}
              loading="lazy"
              className="w-full aspect-[16/9] object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          )}
        </Link>

        <div className="p-5 sm:p-6 space-y-3">
          <div className="flex items-baseline justify-between gap-3">
            <span className="text-xs font-semibold text-[var(--accent)]">
              {pick(project.kindLabel)}
            </span>
          </div>

          <h3 className="font-display text-xl sm:text-2xl font-semibold text-[var(--ink)] leading-snug">
            <Link
              to={`/karya/${project.slug}`}
              tabIndex={tabIndex}
              className="hover:text-[var(--accent)] transition-colors"
            >
              {project.title}
            </Link>
          </h3>

          <p className="type-small text-[var(--ink-muted)] line-clamp-3">
            {pick(project.summary)}
          </p>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-0.5 text-xs font-medium bg-[var(--bg)] border border-[var(--line)] rounded-[2px] text-[var(--ink-muted)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-[var(--line)] flex flex-wrap items-center justify-between gap-3">
        <Link
          to={`/karya/${project.slug}`}
          tabIndex={tabIndex}
          className="min-h-[44px] inline-flex items-center text-sm font-semibold text-[var(--accent)] hover:underline underline-offset-4"
        >
          {t.karya.openDetail}
        </Link>

        <div className="flex items-center gap-2">
          {project.links.live && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={tabIndex}
              aria-label={`${t.karya.liveDemo}: ${project.title}`}
              className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-[2px] border border-[var(--line)] text-[var(--ink-muted)] hover:border-[var(--accent)] hover:text-[var(--ink)] transition-colors"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
          {project.links.repo && (
            <a
              href={project.links.repo}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={tabIndex}
              aria-label={`${t.karya.sourceCode}: ${project.title}`}
              className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-[2px] border border-[var(--line)] text-[var(--ink-muted)] hover:border-[var(--accent)] hover:text-[var(--ink)] transition-colors"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function Karya() {
  const { t, lang } = useT();
  const { motionActive } = useExperience();
  const [filter, setFilter] = useState<ProjectFilter>("all");
  const [marqueePaused, setMarqueePaused] = useState<boolean>(false);

  const filtered = useMemo(
    () => (filter === "all" ? projects : projects.filter((p) => p.kind === filter)),
    [filter]
  );

  // Repeat items enough times inside half-track so even filtered views fill wide monitors seamlessly
  const baseTrack = useMemo(() => {
    if (filtered.length === 0) return [];
    if (filtered.length >= 4) return filtered;
    const repeated: Project[] = [];
    while (repeated.length < 4) {
      repeated.push(...filtered);
    }
    return repeated;
  }, [filtered]);

  const filterKinds: ProjectFilter[] = ["all", "Web", "ML", "System", "Portfolio"];
  const isTrackPaused = marqueePaused || !motionActive;

  return (
    <section
      id="karya"
      aria-labelledby="karya-heading"
      className="relative z-10 py-[var(--section-py)] border-t border-[var(--line)] bg-[var(--bg)] transition-colors duration-300"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 space-y-10">
        {/* Header + category filters + WCAG 2.2.2 pause control */}
        <div className="grid gap-6 lg:grid-cols-12 items-end">
          <div className="lg:col-span-6 min-w-0">
            <RevealWeave showRule>
              <h2 id="karya-heading" className="type-display-l text-[var(--ink)]">
                {t.karya.heading}
              </h2>
              <p className="mt-3 type-body text-[var(--ink-muted)]">
                {t.karya.intro}
              </p>
            </RevealWeave>
          </div>

          <div className="lg:col-span-6 min-w-0 flex flex-wrap lg:justify-end items-center gap-2">
            <div role="group" aria-label={t.karya.heading} className="flex flex-wrap gap-2">
              {filterKinds.map((kind) => {
                const selected = filter === kind;
                return (
                  <button
                    key={kind}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setFilter(kind)}
                    className={cn(
                      "min-h-[44px] px-4 rounded-[2px] text-sm font-medium border transition-colors",
                      selected
                        ? "bg-[var(--accent)] text-[var(--accent-ink)] border-[var(--accent)] font-semibold"
                        : "bg-transparent text-[var(--ink-muted)] border-[var(--line)] hover:border-[var(--line-strong)] hover:text-[var(--ink)]"
                    )}
                  >
                    {kind === "all" ? t.keahlian.allGroups : kind}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              aria-pressed={marqueePaused}
              onClick={() => setMarqueePaused(!marqueePaused)}
              className={cn(
                "min-h-[44px] inline-flex items-center gap-1.5 px-3.5 rounded-[2px] text-xs font-semibold border transition-colors",
                marqueePaused
                  ? "border-[var(--accent)] text-[var(--accent)]"
                  : "border-[var(--line-strong)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
              )}
            >
              {marqueePaused ? (
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>
                {marqueePaused
                  ? lang === "id"
                    ? "Putar gulir"
                    : "Play scroll"
                  : lang === "id"
                    ? "Jeda gulir"
                    : "Pause scroll"}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Seamless full-bleed infinite right-to-left horizontal marquee (strictly overflow-hidden) */}
      {filtered.length === 0 ? (
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 mt-10">
          <div className="border-t border-[var(--line)] py-12 space-y-4">
            <p className="type-body text-[var(--ink-muted)]">{t.karya.empty}</p>
            <button
              type="button"
              onClick={() => setFilter("all")}
              className="min-h-[44px] px-5 rounded-[2px] border border-[var(--line-strong)] text-sm font-semibold text-[var(--ink)] hover:border-[var(--accent)]"
            >
              {t.karya.resetFilter}
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-10 relative w-full max-w-full overflow-hidden work-marquee-viewport">
          {/* Subtle edge fade masks on wider screens */}
          <div
            aria-hidden="true"
            className="hidden sm:block pointer-events-none absolute inset-y-0 left-0 w-16 lg:w-24 z-10"
            style={{
              background: "linear-gradient(90deg, var(--bg) 0%, transparent 100%)",
            }}
          />
          <div
            aria-hidden="true"
            className="hidden sm:block pointer-events-none absolute inset-y-0 right-0 w-16 lg:w-24 z-10"
            style={{
              background: "linear-gradient(270deg, var(--bg) 0%, transparent 100%)",
            }}
          />

          <div
            className="work-marquee-track"
            data-paused={isTrackPaused ? "true" : "false"}
          >
            {/* Track half A (accessible to keyboard & screen readers) */}
            <div className="flex items-stretch gap-6 pr-6">
              {baseTrack.map((project, idx) => (
                <ProjectMarqueeCard
                  key={`a-${project.slug}-${idx}`}
                  project={project}
                  decorativeCopy={idx >= filtered.length}
                />
              ))}
            </div>

            {/* Track half B (seamless visual loop mirror, hidden from assistive tech) */}
            <div className="flex items-stretch gap-6 pr-6" aria-hidden="true">
              {baseTrack.map((project, idx) => (
                <ProjectMarqueeCard
                  key={`b-${project.slug}-${idx}`}
                  project={project}
                  decorativeCopy
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
