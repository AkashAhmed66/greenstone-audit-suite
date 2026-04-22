import { createFileRoute, Link, Outlet } from "@tanstack/react-router";
import heroImg from "@/assets/hero-forest.jpg";

export const Route = createFileRoute("/trainings")({
  component: TrainingsLayout,
});

function TrainingsLayout() {
  return (
    <>
      <section className="relative pt-40 pb-12 md:pt-48 md:pb-16 overflow-hidden">
        <img src={heroImg} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-deep/45 via-forest-deep/35 to-forest-deep/85" />
        <div className="absolute inset-0 bg-noise opacity-30" />
        <div className="container-edge relative max-w-5xl">
          <p className="text-xs uppercase tracking-[0.3em] text-leaf">Learning & Development</p>
          <h1 className="mt-5 font-display text-5xl md:text-7xl text-cream leading-[1.02] text-balance">
            Training that <em className="not-italic italic text-leaf">embeds</em> sustainability into operations.
          </h1>
          <p className="mt-7 max-w-2xl text-lg text-cream/80 leading-relaxed text-pretty">
            From IRCA-aligned lead-auditor courses to executive workshops on SBTi, our trainers have
            equipped 18,000+ professionals across 400+ organisations.
          </p>
          <nav className="mt-10 flex gap-2 border-b border-cream/35">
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
          "px-5 py-3 text-sm font-medium text-cream border-b-2 border-cream -mb-px",
      }}
      activeOptions={{ exact }}
      className="px-5 py-3 text-sm font-medium text-cream/75 hover:text-cream border-b-2 border-transparent -mb-px transition-colors"
    >
      {label}
    </Link>
  );
}
