import { createFileRoute, Link, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/trainings")({
  component: TrainingsLayout,
});

function TrainingsLayout() {
  return (
    <>
      <section className="pt-40 pb-12 md:pt-48 md:pb-16 bg-sand/40">
        <div className="container-edge max-w-5xl">
          <p className="text-xs uppercase tracking-[0.3em] text-clay">Learning & Development</p>
          <h1 className="mt-5 font-display text-5xl md:text-7xl text-forest-deep leading-[1.02] text-balance">
            Training that <em className="not-italic italic text-clay">embeds</em> sustainability into operations.
          </h1>
          <p className="mt-7 max-w-2xl text-lg text-foreground/70 leading-relaxed text-pretty">
            From IRCA-aligned lead-auditor courses to executive workshops on SBTi, our trainers have
            equipped 18,000+ professionals across 400+ organisations.
          </p>
          <nav className="mt-10 flex gap-2 border-b border-border/60">
            <TabLink to="/trainings" label="Courses" exact />
            <TabLink to="/trainings/schedules" label="Training Schedules" />
          </nav>
        </div>
      </section>
      <Outlet />
    </>
  );
}

function TabLink({ to, label, exact = false }: { to: string; label: string; exact?: boolean }) {
  return (
    <Link
      to={to}
      activeProps={{
        className:
          "px-5 py-3 text-sm font-medium text-forest-deep border-b-2 border-forest-deep -mb-px",
      }}
      activeOptions={{ exact }}
      className="px-5 py-3 text-sm font-medium text-foreground/60 hover:text-forest-deep border-b-2 border-transparent -mb-px transition-colors"
    >
      {label}
    </Link>
  );
}
