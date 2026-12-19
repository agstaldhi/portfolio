import { useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { LazyMotion, domAnimation, m } from "framer-motion";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";
import { getProjectBySlug, projects } from "@/data/projects";
import { useT } from "@/i18n/context";
import { useExperience } from "@/hooks/experienceContext";
import { Button } from "@/components/ui/button";

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { t, pick } = useT();
  const { motionActive } = useExperience();

  const project = slug ? getProjectBySlug(slug) : undefined;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        navigate("/#karya");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [navigate]);

  if (!project) {
    return (
      <main id="main-content" className="relative z-10 min-h-[80svh] pt-28 pb-20 bg-[var(--bg)]/95">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="rounded-[6px] border border-[var(--line)] bg-[var(--bg-elevated)] p-8 max-w-xl space-y-5">
            <h1 className="type-display-l text-[var(--ink)]">{t.karya.notFoundTitle}</h1>
            <p className="type-body text-[var(--ink-muted)]">{t.karya.notFoundBody}</p>
            <Button asChild>
              <Link to="/#karya">{t.karya.backToWork}</Link>
            </Button>
          </div>
        </div>
      </main>
    );
  }

  const currentIdx = projects.findIndex((p) => p.slug === project.slug);
  const nextProject = projects[(currentIdx + 1) % projects.length];

  return (
    <LazyMotion features={domAnimation}>
      <main id="main-content" className="relative z-10 min-h-screen pt-24 pb-20 bg-[var(--bg)]">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8 lg:px-12">
          <m.article
            initial={motionActive ? { opacity: 0, y: 20 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-12"
          >
            <div>
              <Link
                to="/#karya"
                className="min-h-[44px] inline-flex items-center gap-2 text-sm font-medium text-[var(--ink-muted)] hover:text-[var(--accent)] transition-colors"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>{t.karya.backToWork}</span>
              </Link>
            </div>

            <header className="space-y-5 border-b border-[var(--line)] pb-10">
              <p className="type-small font-semibold text-[var(--accent)]">
                {pick(project.kindLabel)}
              </p>
              <h1 className="type-display-l text-[var(--ink)]">{project.title}</h1>
              <p className="type-body text-[var(--ink-muted)]">{pick(project.summary)}</p>
            </header>

            <dl className="grid gap-6 sm:grid-cols-3 border-b border-[var(--line)] pb-8">
              <div>
                <dt className="type-small text-[var(--ink-muted)]">{t.karya.roleLabel}</dt>
                <dd className="mt-1 font-semibold text-[var(--ink)]">{pick(project.role)}</dd>
              </div>
              <div>
                <dt className="type-small text-[var(--ink-muted)]">{t.karya.yearLabel}</dt>
                <dd className="mt-1 font-semibold text-[var(--ink)]">
                  {project.year ?? t.karya.yearTodo}
                </dd>
              </div>
              <div>
                <dt className="type-small text-[var(--ink-muted)]">{t.karya.stackLabel}</dt>
                <dd className="mt-1 font-semibold text-[var(--ink)]">
                  {project.stack.join(", ")}
                </dd>
              </div>
            </dl>

            {project.images.length > 0 && (
              <div className="space-y-6">
                {project.images.map((image, idx) => (
                  <figure
                    key={idx}
                    className="rounded-[6px] border border-[var(--line)] bg-[var(--bg-elevated)] p-3 sm:p-5"
                  >
                    <img
                      src={image.src}
                      alt={pick(image.alt)}
                      width={image.width}
                      height={image.height}
                      fetchPriority={idx === 0 ? "high" : undefined}
                      loading={idx === 0 ? undefined : "lazy"}
                      className="w-full h-auto rounded-[3px]"
                    />
                    <figcaption className="mt-3 type-small text-[var(--ink-muted)]">
                      {pick(image.alt)}
                    </figcaption>
                  </figure>
                ))}
              </div>
            )}

            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7 space-y-8">
                {project.problem && (
                  <section className="space-y-2">
                    <h2 className="type-heading text-[var(--ink)]">{t.karya.problemHeading}</h2>
                    <p className="type-body text-[var(--ink-muted)]">{pick(project.problem)}</p>
                  </section>
                )}

                {project.work && (
                  <section className="space-y-2">
                    <h2 className="type-heading text-[var(--ink)]">{t.karya.workHeading}</h2>
                    <p className="type-body text-[var(--ink-muted)]">{pick(project.work)}</p>
                  </section>
                )}

                <section className="space-y-2">
                  <h2 className="type-heading text-[var(--ink)]">{t.karya.outcomeHeading}</h2>
                  <p className="type-body text-[var(--ink-muted)]">
                    {project.outcome ? pick(project.outcome) : t.karya.outcomeTodo}
                  </p>
                </section>
              </div>

              <aside className="lg:col-span-4 lg:col-start-9 rounded-[6px] border border-[var(--line)] bg-[var(--bg-elevated)] p-6 space-y-4 self-start">
                <h2 className="type-heading text-[var(--ink)]">{t.karya.linksHeading}</h2>

                {!project.links.live && !project.links.repo ? (
                  <p className="type-small text-[var(--ink-muted)]">
                    {t.karya.noExternalLinks}
                  </p>
                ) : (
                  <div className="flex flex-col gap-3">
                    {project.links.live && (
                      <Button asChild size="lg">
                        <a
                          href={project.links.live}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <ExternalLink className="h-4 w-4" aria-hidden="true" />
                          <span>{t.karya.liveDemo}</span>
                        </a>
                      </Button>
                    )}
                    {project.links.repo && (
                      <Button asChild size="lg" variant="outline">
                        <a
                          href={project.links.repo}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Github className="h-4 w-4" aria-hidden="true" />
                          <span>{t.karya.sourceCode}</span>
                        </a>
                      </Button>
                    )}
                  </div>
                )}
              </aside>
            </div>

            {nextProject && nextProject.slug !== project.slug && (
              <div className="border-t border-[var(--line)] pt-8 flex flex-col sm:flex-row sm:items-baseline justify-between gap-3">
                <span className="type-small text-[var(--ink-muted)]">
                  {t.karya.nextProject}
                </span>
                <Link
                  to={`/karya/${nextProject.slug}`}
                  className="min-h-[44px] inline-flex items-center font-display text-2xl sm:text-3xl font-semibold text-[var(--accent)] hover:underline underline-offset-4"
                >
                  {nextProject.title}
                </Link>
              </div>
            )}
          </m.article>
        </div>
      </main>
    </LazyMotion>
  );
}
