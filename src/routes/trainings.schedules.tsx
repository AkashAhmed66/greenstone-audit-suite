import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Calendar, MapPin, Users, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { api, type TrainingSchedule } from "@/lib/api";

export const Route = createFileRoute("/trainings/schedules")({
  loader: (): Promise<TrainingSchedule[]> => api.getTrainingSchedules(),
  head: () => ({
    meta: [
      { title: "Training Schedules — Upcoming Sessions | NBM International" },
      {
        name: "description",
        content: "Upcoming public training sessions across Dhaka, Chattogram, Colombo, Ho Chi Minh City and online.",
      },
      { property: "og:title", content: "Upcoming Training Sessions | NBM International" },
      {
        property: "og:description",
        content: "Browse and register for upcoming NBM training programs by city, format and date.",
      },
    ],
  }),
  errorComponent: ({ error }) => (
    <div className="container-edge py-20">
      <p className="text-foreground/70">Could not load schedules: {error.message}</p>
    </div>
  ),
  component: SchedulesPage,
});

function SchedulesPage() {
  const all = Route.useLoaderData();
  const [city, setCity] = useState<string>("All");

  const cities = useMemo(() => ["All", ...Array.from(new Set(all.map((s) => s.city)))], [all]);
  const filtered = city === "All" ? all : all.filter((s) => s.city === city);

  return (
    <section className="py-16 md:py-24">
      <div className="container-edge">
        <div className="flex flex-wrap gap-2 mb-10">
          {cities.map((c) => {
            const active = c === city;
            return (
              <button
                key={c}
                onClick={() => setCity(c)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  active
                    ? "bg-forest-deep text-cream"
                    : "bg-card border border-border/60 text-foreground/70 hover:text-forest-deep"
                }`}
              >
                {c}
              </button>
            );
          })}
        </div>

        <div className="overflow-hidden rounded-2xl border border-border/60 bg-card">
          <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-4 bg-sand/50 text-xs uppercase tracking-[0.2em] text-foreground/60">
            <div className="col-span-4">Course</div>
            <div className="col-span-2">Dates</div>
            <div className="col-span-3">Location</div>
            <div className="col-span-1">Seats</div>
            <div className="col-span-1">Fee</div>
            <div className="col-span-1 text-right">Status</div>
          </div>

          <ul className="divide-y divide-border/60">
            {filtered.map((s, i) => (
              <motion.li
                key={s.id}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: i * 0.03, duration: 0.35 }}
                className="px-6 py-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center hover:bg-sand/30 transition-colors"
              >
                <div className="md:col-span-4">
                  <p className="font-display text-lg text-forest-deep leading-tight">{s.courseTitle}</p>
                  <p className="mt-1 text-xs text-foreground/55 font-mono">{s.id}</p>
                </div>
                <div className="md:col-span-2 flex items-center gap-2 text-sm text-foreground/75">
                  <Calendar className="h-4 w-4 text-clay shrink-0" />
                  {formatRange(s.startDate, s.endDate)}
                </div>
                <div className="md:col-span-3 flex items-start gap-2 text-sm text-foreground/75">
                  <MapPin className="h-4 w-4 text-clay mt-0.5 shrink-0" />
                  <div>
                    <p className="font-medium text-forest-deep">{s.city}</p>
                    <p className="text-xs text-foreground/55">{s.venue}</p>
                  </div>
                </div>
                <div className="md:col-span-1 flex items-center gap-1.5 text-sm text-foreground/75">
                  <Users className="h-4 w-4 text-clay" /> {s.seats}
                </div>
                <div className="md:col-span-1 text-sm font-medium text-forest-deep">{s.fee}</div>
                <div className="md:col-span-1 md:text-right">
                  <span
                    className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium ${
                      s.status === "Filling fast"
                        ? "bg-clay/15 text-clay"
                        : "bg-forest/15 text-forest-deep"
                    }`}
                  >
                    {s.status}
                  </span>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>

        {filtered.length === 0 && (
          <p className="mt-8 text-center text-foreground/60">No sessions scheduled for this city yet.</p>
        )}

        <div className="mt-10 flex justify-center">
          <Button asChild className="rounded-full bg-forest-deep text-cream hover:bg-forest h-12 px-7">
            <Link to="/contact">Reserve a seat <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

function formatRange(start: string, end: string) {
  const s = new Date(start);
  const e = new Date(end);
  const sameMonth = s.getMonth() === e.getMonth() && s.getFullYear() === e.getFullYear();
  const fmt = (d: Date, opts: Intl.DateTimeFormatOptions) => d.toLocaleDateString("en-GB", opts);
  if (start === end) return fmt(s, { day: "2-digit", month: "short", year: "numeric" });
  if (sameMonth) {
    return `${s.getDate()}–${fmt(e, { day: "2-digit", month: "short", year: "numeric" })}`;
  }
  return `${fmt(s, { day: "2-digit", month: "short" })} – ${fmt(e, { day: "2-digit", month: "short", year: "numeric" })}`;
}
