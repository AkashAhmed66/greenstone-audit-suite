import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Clock, Layers, Monitor } from "lucide-react";
import { Button } from "@/components/ui/button";
import { api, type TrainingCourse } from "@/lib/api";

export const Route = createFileRoute("/trainings/")({
  loader: (): Promise<TrainingCourse[]> => api.getTrainingCourses(),
  head: () => ({
    meta: [
      { title: "Trainings — Course Catalogue | NBM International" },
      {
        name: "description",
        content:
          "Lead-auditor, internal-auditor and executive workshops on ISO standards, social compliance, GHG accounting and SBTi.",
      },
      { property: "og:title", content: "Training Catalogue | NBM International" },
      {
        property: "og:description",
        content: "Browse our public and in-house training programs across management systems, climate and social compliance.",
      },
    ],
  }),
  errorComponent: ({ error }) => (
    <div className="container-edge py-20">
      <p className="text-foreground/70">Could not load courses: {error.message}</p>
    </div>
  ),
  component: TrainingsIndex,
});

function TrainingsIndex() {
  const courses = Route.useLoaderData();

  const grouped = courses.reduce<Record<string, TrainingCourse[]>>((acc, c) => {
    (acc[c.category] = acc[c.category] || []).push(c);
    return acc;
  }, {});

  return (
    <section className="py-16 md:py-24">
      <div className="container-edge space-y-16">
        {Object.entries(grouped).map(([category, list]) => (
          <div key={category}>
            <div className="flex items-end justify-between mb-8">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-clay">{category}</p>
                <h2 className="mt-2 font-display text-3xl text-forest-deep">{list.length} program{list.length > 1 ? "s" : ""}</h2>
              </div>
            </div>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {list.map((c, i) => (
                <motion.article
                  key={c.slug}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ delay: i * 0.04, duration: 0.45 }}
                  className="group rounded-2xl border border-border/60 bg-card p-6 flex flex-col hover-lift"
                >
                  <h3 className="font-display text-xl text-forest-deep leading-tight">{c.title}</h3>
                  <p className="mt-3 text-sm text-foreground/65 leading-relaxed flex-1">{c.summary}</p>
                  <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-xs text-foreground/60">
                    <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" />{c.duration}</span>
                    <span className="inline-flex items-center gap-1.5"><Layers className="h-3.5 w-3.5" />{c.level}</span>
                    <span className="inline-flex items-center gap-1.5"><Monitor className="h-3.5 w-3.5" />{c.format}</span>
                  </div>
                  <Link
                    to="/trainings/schedules"
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-forest-deep group-hover:text-clay transition-colors"
                  >
                    View schedules <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </motion.article>
              ))}
            </div>
          </div>
        ))}

        <div className="rounded-3xl bg-forest-deep text-cream p-10 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-leaf">In-house training</p>
            <h3 className="mt-3 font-display text-3xl">Need a tailored program for your team?</h3>
          </div>
          <Button asChild size="lg" className="rounded-full bg-cream text-forest-deep hover:bg-leaf h-12 px-7">
            <Link to="/contact">Request a quote <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
