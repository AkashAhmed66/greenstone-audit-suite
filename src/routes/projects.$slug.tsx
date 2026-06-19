import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Building2, ChevronRight, Clock, MapPin, User } from "lucide-react";
import { z } from "zod";
import heroImg from "@/assets/hero-forest.jpg";
import { Button } from "@/components/ui/button";
import { api, type Project } from "@/lib/api";

const sanitizeSearchIdentifier = (value: unknown): string | undefined => {
  if (typeof value !== "string") return undefined;

  let normalized = value.trim();
  try {
    normalized = decodeURIComponent(normalized);
  } catch {
    // Keep value when it is not URI encoded.
  }

  while (
    (normalized.startsWith('"') && normalized.endsWith('"')) ||
    (normalized.startsWith("'") && normalized.endsWith("'"))
  ) {
    normalized = normalized.slice(1, -1).trim();
  }

  return normalized || undefined;
};

type ProjectDetailLoaderData = {
  project: Project;
  related: Project[];
};

export const Route = createFileRoute("/projects/$slug")({
  validateSearch: z.object({
    projectId: z.preprocess(sanitizeSearchIdentifier, z.string().optional()),
  }),
  loaderDeps: ({ search }) => ({ projectId: search.projectId }),
  loader: async ({ params, deps }): Promise<ProjectDetailLoaderData> => {
    const projects = await api.getProjects();
    const project =
      (deps.projectId ? projects.find((p) => p.id === deps.projectId) : undefined) ??
      projects.find((p) => p.slug === params.slug);

    if (!project) throw notFound();

    const related = projects.filter(
      (p) => p.categorySlug === project.categorySlug && p.id !== project.id,
    );

    return { project, related };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.project?.title ?? "Project"} — NBM International` },
      { name: "description", content: loaderData?.project?.summary ?? "" },
      { property: "og:title", content: `${loaderData?.project?.title ?? "Project"} | NBM International` },
      { property: "og:description", content: loaderData?.project?.summary ?? "" },
    ],
  }),
  errorComponent: ({ error }) => (
    <div className="container-edge pt-40 pb-24">
      <p className="text-clay text-sm uppercase tracking-[0.3em]">Error</p>
      <h1 className="mt-4 font-display text-4xl text-forest-deep">Could not load project</h1>
      <p className="mt-4 text-foreground/70">{error.message}</p>
    </div>
  ),
  notFoundComponent: () => (
    <div className="container-edge pt-40 pb-24">
      <p className="text-clay text-sm uppercase tracking-[0.3em]">404</p>
      <h1 className="mt-4 font-display text-4xl text-forest-deep">Project not found</h1>
      <Button asChild className="mt-6 rounded-full bg-forest-deep text-cream">
        <Link to="/projects">Back to all projects</Link>
      </Button>
    </div>
  ),
  component: ProjectDetailPage,
});

function ProjectDetailPage() {
  const { project, related } = Route.useLoaderData();

  const heroImage = project.image || heroImg;
  const facts = [
    { icon: User, label: "Client", value: project.clientName },
    { icon: MapPin, label: "Location", value: project.location },
    { icon: Clock, label: "Duration", value: project.duration },
  ].filter((fact) => Boolean(fact.value));

  return (
    <>
      <section className="relative pt-40 pb-16 md:pt-48 md:pb-24 overflow-hidden">
        <img src={heroImage} alt={project.title} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-deep/45 via-forest-deep/35 to-forest-deep/85" />
        <div className="absolute inset-0 bg-noise opacity-30" />
        <div className="container-edge relative max-w-5xl">
          <Link
            to={`/projects`}
            search={{ service: project.categorySlug }}
            className="text-xs uppercase tracking-[0.3em] text-leaf hover:text-cream"
          >
            ← {project.categoryTitle}
          </Link>
          <div className="mt-6 flex items-center gap-4">
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-forest-deep/80 text-cream backdrop-blur">
              <Building2 className="h-6 w-6" />
            </span>
            <p className="text-xs uppercase tracking-[0.3em] text-cream/70">
              {project.serviceTypeTitle ? `${project.serviceTypeTitle} · Project` : "Project"}
            </p>
          </div>
          <h1 className="mt-5 font-display text-5xl md:text-7xl text-cream leading-[1.02] text-balance">
            {project.title}
          </h1>
          {project.summary && (
            <p className="mt-7 max-w-3xl text-lg text-cream/80 leading-relaxed text-pretty">
              {project.summary}
            </p>
          )}
        </div>
      </section>

      <section className="py-20 md:py-28 bg-cream">
        <div className="container-edge max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(320px,0.75fr)] items-start">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55 }}
              className="overflow-hidden rounded-[2rem] border border-border/60 bg-card shadow-elegant"
            >
              <div className="relative aspect-[16/10] bg-sand/30">
                <img src={heroImage} alt={project.title} className="h-full w-full object-cover" loading="eager" />
                <div className="absolute inset-0 bg-gradient-to-tr from-forest-deep/25 via-transparent to-transparent" />
                {project.status && (
                  <span className="absolute left-5 top-5 rounded-full bg-cream/90 px-3 py-1 text-xs font-medium capitalize text-forest-deep shadow-soft">
                    {project.status}
                  </span>
                )}
              </div>

              <div className="p-6 md:p-8">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-forest-deep/8 px-3 py-1 text-xs font-medium text-forest-deep">
                    {project.categoryTitle}
                  </span>
                  {project.serviceTypeTitle && (
                    <span className="rounded-full border border-border/60 px-3 py-1 text-xs text-foreground/60">
                      {project.serviceTypeTitle}
                    </span>
                  )}
                </div>

                <p className="mt-5 text-sm uppercase tracking-[0.28em] text-clay">Overview</p>
                <h2 className="mt-4 font-display text-3xl md:text-4xl text-forest-deep leading-[1.08]">
                  {project.title}
                </h2>
                {project.description ? (
                  <div
                    className="mt-4 max-w-3xl text-base md:text-lg text-foreground/75 leading-relaxed space-y-4"
                    dangerouslySetInnerHTML={{ __html: project.description }}
                  />
                ) : (
                  <p className="mt-4 max-w-3xl text-base md:text-lg text-foreground/75 leading-relaxed">
                    {project.summary}
                  </p>
                )}

                {facts.length > 0 && (
                  <dl className="mt-7 grid gap-4 sm:grid-cols-3">
                    {facts.map((fact) => (
                      <div key={fact.label} className="rounded-2xl bg-sand/30 p-5 border border-border/60">
                        <div className="flex items-center gap-2 text-clay">
                          <fact.icon className="h-4 w-4" />
                          <dt className="text-xs uppercase tracking-[0.24em]">{fact.label}</dt>
                        </div>
                        <dd className="mt-2 text-sm font-medium text-forest-deep">{fact.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}
              </div>
            </motion.div>

            <aside className="lg:sticky lg:top-28 space-y-4">
              <div className="rounded-[1.75rem] border border-border/60 bg-card p-5 shadow-soft">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-forest-deep text-cream">
                    <Building2 className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-[0.28em] text-clay">More projects</p>
                    <p className="text-sm text-foreground/65">{project.categoryTitle}</p>
                  </div>
                </div>

                <div className="minimal-scrollbar mt-5 max-h-[24rem] space-y-2 overflow-y-auto">
                  {related.length > 0 ? (
                    related.map((item) => (
                      <Link
                        key={item.id}
                        to={`/projects/${item.slug}`}
                        search={{ projectId: item.id }}
                        className="group flex items-start justify-between rounded-2xl border border-border/60 bg-sand/20 px-4 py-3 hover:border-clay/50 hover:bg-sand/40 transition-colors"
                      >
                        <div>
                          <p className="font-medium text-forest-deep group-hover:text-clay transition-colors">{item.title}</p>
                          <p className="mt-1 text-xs leading-snug text-foreground/60">
                            {[item.clientName, item.location].filter(Boolean).join(" • ") || item.summary}
                          </p>
                        </div>
                        <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-clay opacity-70" />
                      </Link>
                    ))
                  ) : (
                    <p className="rounded-2xl border border-dashed border-border/70 bg-sand/20 px-4 py-6 text-center text-sm text-foreground/60">
                      No other projects in this service yet.
                    </p>
                  )}
                </div>
              </div>

              <div className="rounded-[1.75rem] bg-gradient-forest text-cream p-6 md:p-7 shadow-elegant overflow-hidden relative">
                <div className="absolute inset-0 bg-noise opacity-20" />
                <div className="relative">
                  <p className="text-xs uppercase tracking-[0.28em] text-leaf">Planning something similar?</p>
                  <h2 className="mt-3 font-display text-2xl leading-tight">Let's deliver your next project.</h2>
                  <p className="mt-3 text-sm text-cream/75 leading-relaxed">
                    Our teams scope, plan and execute work like this across sectors. Tell us what you have in mind.
                  </p>
                  <Button asChild className="mt-6 rounded-full bg-cream text-forest-deep hover:bg-leaf h-11 px-6">
                    <Link to="/contact">Request a quote <ArrowRight className="ml-2 h-4 w-4" /></Link>
                  </Button>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
