import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowRight,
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
import { SectionHeading } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/button";
import { api, type ServiceCategory } from "@/lib/api";
import { getServiceVisual } from "@/lib/service-media";

const ICONS: Record<string, LucideIcon> = {
  ShieldCheck,
  Lightbulb,
  FileBarChart,
  Leaf,
  GraduationCap,
  Calculator,
  Cpu,
};

export const Route = createFileRoute("/services/")({
  loader: (): Promise<ServiceCategory[]> => api.getServiceCategories(),
  head: () => ({
    meta: [
      { title: "Services — Audit, Advisory, Sustainability & Training | NBM International" },
      {
        name: "description",
        content:
          "Seven practice areas: assessment & certification, advisory, sustainability reporting & SBTi, environmental, training, finance and IT.",
      },
      { property: "og:title", content: "NBM Services — End-to-end ESG Assurance" },
      {
        property: "og:description",
        content:
          "From ISO certification to SBTi target setting and capacity building — one partner for your ESG journey.",
      },
    ],
  }),
  errorComponent: ({ error }) => (
    <div className="container-edge pt-40 pb-24">
      <h1 className="font-display text-3xl text-forest-deep">Could not load services</h1>
      <p className="mt-3 text-foreground/70">{error.message}</p>
    </div>
  ),
  component: ServicesPage,
});

function ServicesPage() {
  const categories = Route.useLoaderData();

  return (
    <>
      <section className="relative pt-40 pb-16 md:pt-48 md:pb-24 overflow-hidden">
        <img src={heroImg} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-deep/45 via-forest-deep/35 to-forest-deep/85" />
        <div className="absolute inset-0 bg-noise opacity-30" />
        <div className="container-edge relative max-w-5xl">
          <p className="text-xs uppercase tracking-[0.3em] text-leaf">Our services</p>
          <h1 className="mt-5 font-display text-5xl md:text-7xl text-cream leading-[1.02] text-balance">
            One partner. <em className="not-italic italic text-leaf">Seven practices.</em> Every step of the ESG journey.
          </h1>
          <p className="mt-7 max-w-2xl text-lg text-cream/80 leading-relaxed text-pretty">
            From compliance audits to SBTi target setting and bespoke software, NBM delivers end-to-end
            assurance and advisory that helps you meet — and exceed — global standards.
          </p>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-edge">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {categories.map((c, i) => {
              const Icon = ICONS[c.icon] ?? ShieldCheck;
              const visual = getServiceVisual(c.slug);
              const cardImage = c.items[0]?.image || visual.image;
              return (
                <motion.article
                  key={c.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ delay: i * 0.05, duration: 0.5 }}
                  className="group overflow-hidden rounded-2xl border border-border/60 bg-card hover-lift"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-sand/30">
                    <img
                      src={cardImage}
                      alt={c.items[0]?.name || c.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/75 via-forest-deep/20 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-7">
                      <div className="max-w-sm">
                        <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-forest-deep text-cream shadow-elegant">
                          <Icon className="h-6 w-6" />
                        </div>
                        <p className="mt-4 text-xs uppercase tracking-[0.22em] text-cream/80">
                          {c.items.length} sub service{c.items.length === 1 ? "" : "s"}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col p-7">
                    <h3 className="font-display text-2xl text-forest-deep leading-tight">{c.title}</h3>
                    <p className="mt-3 text-sm text-foreground/65 leading-relaxed flex-1">{c.tagline}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {c.items.slice(0, 4).map((item) => (
                        <Link
                          key={item.slug}
                          to={`/services/${c.slug}/${item.slug}`}
                          search={{ serviceId: item.id, categoryId: c.id }}
                          className="rounded-full border border-border/60 bg-sand/30 px-3 py-1 text-xs text-foreground/70 hover:border-clay hover:text-clay transition-colors"
                        >
                          {item.name}
                        </Link>
                      ))}
                    </div>
                    <Link
                      to="/services/$slug"
                      params={{ slug: c.slug }}
                      className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-forest-deep group-hover:text-clay transition-colors"
                    >
                      Explore practice <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-sand/40">
        <div className="container-edge">
          <SectionHeading
            eyebrow="Our process"
            title={<>A simple, <em className="font-display italic text-clay">rigorous</em> path to assurance.</>}
            align="center"
          />
          <div className="mt-14 grid gap-6 md:grid-cols-4">
            {[
              { n: "01", t: "Discover", d: "We map your standards, scope and stakeholder expectations." },
              { n: "02", t: "Plan", d: "A tailored roadmap with clear milestones and accountabilities." },
              { n: "03", t: "Assess", d: "On-site and off-site evaluation by certified senior auditors." },
              { n: "04", t: "Deliver", d: "Actionable reports, certificates and continuous-improvement plans." },
            ].map((p) => (
              <div key={p.n} className="bg-cream rounded-2xl p-7 hover-lift">
                <p className="font-display text-3xl text-clay">{p.n}</p>
                <h3 className="mt-3 font-display text-xl text-forest-deep">{p.t}</h3>
                <p className="mt-2 text-sm text-foreground/65 leading-relaxed">{p.d}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button asChild className="rounded-full bg-forest-deep text-cream hover:bg-forest h-12 px-7">
              <Link to="/contact">Request a proposal <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
