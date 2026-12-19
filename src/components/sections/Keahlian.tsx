import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { skills, skillGroupLabels, type SkillGroup } from "@/data/stack";
import { getProjectBySlug } from "@/data/projects";
import { useT } from "@/i18n/context";
import { RevealWeave } from "@/components/layout/RevealWeave";
import { cn } from "@/lib/cn";

type GroupFilter = "all" | SkillGroup;

export function Keahlian() {
  const { t, pick } = useT();
  const [group, setGroup] = useState<GroupFilter>("all");
  const [selectedId, setSelectedId] = useState<string>(skills[0].id);

  const visibleSkills = useMemo(
    () => (group === "all" ? skills : skills.filter((s) => s.group === group)),
    [group]
  );

  const selectedSkill =
    visibleSkills.find((s) => s.id === selectedId) ?? visibleSkills[0] ?? skills[0];

  const groups: GroupFilter[] = ["all", "frontend", "creative", "backend"];

  return (
    <section
      id="keahlian"
      aria-labelledby="keahlian-heading"
      className="relative z-10 py-[var(--section-py)] border-t border-[var(--line)] bg-[var(--bg)] transition-colors duration-300"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 grid gap-10 lg:grid-cols-12 items-start">
        <div className="lg:col-span-5 min-w-0 space-y-6">
          <RevealWeave showRule>
            <h2 id="keahlian-heading" className="type-display-l text-[var(--ink)]">
              {t.keahlian.heading}
            </h2>
            <p className="mt-3 type-body text-[var(--ink-muted)]">
              {t.keahlian.instruction}
            </p>
          </RevealWeave>

          <div role="group" aria-label={t.keahlian.heading} className="flex flex-wrap gap-2">
            {groups.map((g) => {
              const active = group === g;
              return (
                <button
                  key={g}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setGroup(g);
                    const next = g === "all" ? skills : skills.filter((s) => s.group === g);
                    if (next.length > 0 && !next.some((s) => s.id === selectedId)) {
                      setSelectedId(next[0].id);
                    }
                  }}
                  className={cn(
                    "min-h-[44px] px-3.5 rounded-[2px] text-xs font-semibold border transition-colors",
                    active
                      ? "bg-[var(--accent)] text-[var(--accent-ink)] border-[var(--accent)]"
                      : "border-[var(--line)] text-[var(--ink-muted)] hover:border-[var(--line-strong)] hover:text-[var(--ink)]"
                  )}
                >
                  {g === "all" ? t.keahlian.allGroups : pick(skillGroupLabels[g])}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap gap-2 pt-2 border-t border-[var(--line)]">
            {visibleSkills.map((s) => {
              const active = s.id === selectedSkill.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedId(s.id)}
                  className={cn(
                    "min-h-[44px] px-3.5 rounded-[2px] text-sm font-medium border transition-colors",
                    active
                      ? "border-[var(--accent)] bg-[var(--bg-elevated)] text-[var(--ink)] font-semibold"
                      : "border-[var(--line)] text-[var(--ink-muted)] hover:border-[var(--line-strong)] hover:text-[var(--ink)]"
                  )}
                >
                  {s.name}
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7 min-w-0 rounded-[6px] border border-[var(--line)] bg-[var(--bg-elevated)] p-6 sm:p-8 lg:p-10 space-y-5">
          <p className="type-small font-semibold text-[var(--accent)]">
            {pick(skillGroupLabels[selectedSkill.group])}
          </p>
          <h3 className="type-display-l text-[var(--ink)]">{selectedSkill.name}</h3>
          <p className="type-body text-[var(--ink-muted)]">{pick(selectedSkill.note)}</p>

          {selectedSkill.projectSlugs.length > 0 && (
            <div className="pt-5 border-t border-[var(--line)] space-y-2">
              <p className="type-small font-semibold text-[var(--ink)]">
                {t.keahlian.relatedProjects}
              </p>
              <div className="flex flex-wrap gap-3">
                {selectedSkill.projectSlugs.map((slug) => {
                  const p = getProjectBySlug(slug);
                  if (!p) return null;
                  return (
                    <Link
                      key={slug}
                      to={`/karya/${p.slug}`}
                      className="min-h-[44px] inline-flex items-center text-sm font-semibold text-[var(--accent)] underline underline-offset-4 hover:opacity-85"
                    >
                      {p.title}
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
