import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Lightbulb,
  FileBarChart,
  Leaf,
  GraduationCap,
  Calculator,
  Cpu,
  type LucideIcon,
} from "lucide-react";
import heroImg from "@/assets/hero-forest.jpg";
import { Button } from "@/components/ui/button";
import { api, type ServiceCategory } from "@/lib/api";

const ICONS: Record<string, LucideIcon> = {
  ShieldCheck,
  Lightbulb,
  FileBarChart,
  Leaf,
  GraduationCap,
  Calculator,
  Cpu,
};

export const Route = createFileRoute("/services/$slug")({
  loader: async ({ params }): Promise<ServiceCategory> => {
    const cat = await api.getServiceCategory(params.slug);
    if (!cat) throw notFound();
    return cat;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.title ?? "Service"} — NBM International` },
      { name: "description", content: loaderData?.tagline ?? "" },
      { property: "og:title", content: `${loaderData?.title ?? ""} | NBM International` },
      { property: "og:description", content: loaderData?.description ?? "" },
    ],
  }),
  errorComponent: ({ error }) => (
    <div className="container-edge pt-40 pb-24">
      <p className="text-clay text-sm uppercase tracking-[0.3em]">Error</p>
      <h1 className="mt-4 font-display text-4xl text-forest-deep">Could not load service</h1>
      <p className="mt-4 text-foreground/70">{error.message}</p>
    </div>
  ),
  notFoundComponent: () => (
    <div className="container-edge pt-40 pb-24">
      <p className="text-clay text-sm uppercase tracking-[0.3em]">404</p>
      <h1 className="mt-4 font-display text-4xl text-forest-deep">Service not found</h1>
      <Button asChild className="mt-6 rounded-full bg-forest-deep text-cream">
        <Link to="/services">Back to all services</Link>
      </Button>
    </div>
  ),
  component: ServiceCategoryPage,
});

function ServiceCategoryPage() {
  const cat = Route.useLoaderData();
  const Icon = ICONS[cat.icon] ?? ShieldCheck;

  return (
    <>
      <section className="relative pt-40 pb-16 md:pt-48 md:pb-24 overflow-hidden">
        <img src={heroImg} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-deep/45 via-forest-deep/35 to-forest-deep/85" />
        <div className="absolute inset-0 bg-noise opacity-30" />
        <div className="container-edge relative max-w-5xl">
          <Link to="/services" className="text-xs uppercase tracking-[0.3em] text-leaf hover:text-cream">
            ← All services
          </Link>
          <div className="mt-6 flex items-center gap-4">
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-forest-deep text-cream">
              <Icon className="h-6 w-6" />
            </span>
            <p className="text-xs uppercase tracking-[0.3em] text-cream/70">Service Practice</p>
          </div>
          <h1 className="mt-5 font-display text-5xl md:text-7xl text-cream leading-[1.02] text-balance">
            {cat.title}
          </h1>
          <p className="mt-7 max-w-3xl text-lg text-cream/80 leading-relaxed text-pretty">
            {cat.tagline}
          </p>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-edge grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs uppercase tracking-[0.3em] text-clay">Overview</p>
            <h2 className="mt-4 font-display text-3xl md:text-4xl text-forest-deep leading-[1.1]">
              What this practice delivers
            </h2>
            <p className="mt-6 text-foreground/75 leading-relaxed">{cat.description}</p>
            <Button asChild className="mt-8 rounded-full bg-forest-deep text-cream hover:bg-forest h-11 px-6">
              <Link to="/contact">Talk to a specialist <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>

          <div className="lg:col-span-7">
            <ul className="grid gap-4 sm:grid-cols-2">
              {cat.items.map((item, i) => (
                <motion.li
                  key={item.name}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ delay: i * 0.04, duration: 0.45 }}
                  className="group rounded-2xl border border-border/60 bg-card p-5 hover-lift"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 mt-0.5 text-forest shrink-0" />
                    <div>
                      <p className="font-medium text-forest-deep">{item.name}</p>
                      <p className="mt-1.5 text-sm text-foreground/65 leading-relaxed">{item.summary}</p>
                    </div>
                  </div>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-16 bg-forest-deep text-cream relative overflow-hidden">
        <div className="absolute inset-0 bg-noise opacity-25" />
        <div className="container-edge relative flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-leaf">Ready to start?</p>
            <h3 className="mt-3 font-display text-3xl md:text-4xl">Get a tailored proposal in 24 hours.</h3>
          </div>
          <Button asChild size="lg" className="rounded-full bg-cream text-forest-deep hover:bg-leaf h-12 px-7">
            <Link to="/contact">Request a quote <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
      </section>
    </>
  );
}
