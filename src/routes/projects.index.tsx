import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Building2, Clock, MapPin, User } from "lucide-react";
import { z } from "zod";
import heroImg from "@/assets/hero-forest.jpg";
import { Button } from "@/components/ui/button";
import { api, groupProjectsByCategory, type Project } from "@/lib/api";

export const Route = createFileRoute("/projects/")({
  validateSearch: z.object({
    service: z.string().optional(),
  }),
  loader: (): Promise<Project[]> => api.getProjects(),
  head: () => ({
    meta: [
      { title: "Projects — Delivered Work Across Sectors | NBM International" },
      {
        name: "description",
        content:
          "Explore the projects NBM International has delivered. Filter by service to see relevant work, clients, locations and timelines.",
      },
      { property: "og:title", content: "NBM Projects — Proven Delivery" },
      {
        property: "og:description",
        content: "A portfolio of completed and ongoing projects, sortable by the service that delivered them.",
      },
    ],
  }),
  errorComponent: ({ error }) => (
    <div className="container-edge pt-40 pb-24">
      <h1 className="font-display text-3xl text-forest-deep">Could not load projects</h1>
      <p className="mt-3 text-foreground/70">{error.message}</p>
    </div>
  ),
  component: ProjectsPage,
});

function ProjectsPage() {
  const projects = Route.useLoaderData();
  const { service } = Route.useSearch();

  const groups = groupProjectsByCategory(projects);
  const activeGroup = service ? groups.find((g) => g.slug === service) : undefined;
  const filtered = activeGroup ? activeGroup.projects : projects;

  return (
    <>
      <section className="relative pt-40 pb-16 md:pt-48 md:pb-24 overflow-hidden">
        <img src={heroImg} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-deep/45 via-forest-deep/35 to-forest-deep/85" />
        <div className="absolute inset-0 bg-noise opacity-30" />
        <div className="container-edge relative max-w-5xl">
          <p className="text-xs uppercase tracking-[0.3em] text-leaf">Our work</p>
          <h1 className="mt-5 font-display text-5xl md:text-7xl text-cream leading-[1.02] text-balance">
            Projects that turn <em className="not-italic italic text-leaf">expertise</em> into impact.
          </h1>
          <p className="mt-7 max-w-2xl text-lg text-cream/80 leading-relaxed text-pretty">
            A portfolio of completed and ongoing work across our service areas. Filter by service to see the
            projects most relevant to you.
          </p>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-edge">
          {groups.length > 0 && (
            <div className="mb-12 flex flex-wrap items-center gap-2">
              <Link
                to={`/projects`}
                search={{}}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                  !service
                    ? "border-forest-deep bg-forest-deep text-cream"
                    : "border-border/60 bg-sand/30 text-foreground/70 hover:border-clay hover:text-clay"
                }`}
              >
                All projects
              </Link>
              {groups.map((group) => {
                const isActive = service === group.slug;
                return (
                  <Link
                    key={group.slug}
                    to={`/projects`}
                    search={{ service: group.slug }}
                    className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? "border-forest-deep bg-forest-deep text-cream"
                        : "border-border/60 bg-sand/30 text-foreground/70 hover:border-clay hover:text-clay"
                    }`}
                  >
                    {group.title}
                    <span className={`ml-2 text-xs ${isActive ? "text-cream/70" : "text-foreground/45"}`}>
                      {group.projects.length}
                    </span>
                  </Link>
                );
              })}
            </div>
          )}

          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border/70 bg-sand/20 p-16 text-center">
              <p className="font-display text-2xl text-forest-deep">No projects to show yet</p>
              <p className="mt-3 text-foreground/65">Please check back soon or explore another service.</p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((project, i) => (
                <ProjectCard key={project.id} project={project} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-16 bg-forest-deep text-cream relative overflow-hidden">
        <div className="absolute inset-0 bg-noise opacity-25" />
        <div className="container-edge relative flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-leaf">Have a project in mind?</p>
            <h3 className="mt-3 font-display text-3xl md:text-4xl">Let's build the next one together.</h3>
          </div>
          <Button asChild size="lg" className="rounded-full bg-cream text-forest-deep hover:bg-leaf h-12 px-7">
            <Link to="/contact">Start a conversation <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
      </section>
    </>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: Math.min(index, 6) * 0.05, duration: 0.5 }}
    >
      <Link
        to={`/projects/${project.slug}`}
        search={{ projectId: project.id }}
        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border/60 bg-card hover-lift"
      >
      <div className="relative aspect-[16/10] overflow-hidden bg-sand/30">
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-forest-deep/10 text-forest-deep/40">
            <Building2 className="h-10 w-10" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/55 via-transparent to-transparent" />
        {project.status && (
          <span className="absolute left-4 top-4 rounded-full bg-cream/90 px-3 py-1 text-xs font-medium capitalize text-forest-deep shadow-soft">
            {project.status}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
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

        <h3 className="mt-4 font-display text-2xl text-forest-deep leading-tight">{project.title}</h3>
        {project.summary && (
          <p className="mt-3 text-sm text-foreground/65 leading-relaxed flex-1">{project.summary}</p>
        )}

        <dl className="mt-5 space-y-2 border-t border-border/50 pt-4 text-sm">
          {project.clientName && (
            <div className="flex items-center gap-2 text-foreground/70">
              <User className="h-4 w-4 shrink-0 text-clay" />
              <span>{project.clientName}</span>
            </div>
          )}
          {project.location && (
            <div className="flex items-center gap-2 text-foreground/70">
              <MapPin className="h-4 w-4 shrink-0 text-clay" />
              <span>{project.location}</span>
            </div>
          )}
          {project.duration && (
            <div className="flex items-center gap-2 text-foreground/70">
              <Clock className="h-4 w-4 shrink-0 text-clay" />
              <span>{project.duration}</span>
            </div>
          )}
        </dl>

        <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-forest-deep group-hover:text-clay transition-colors">
          View project <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
      </Link>
    </motion.div>
  );
}
