import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Download, Leaf, Target, Globe2 } from "lucide-react";
import heroImg from "@/assets/hero-forest.jpg";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/button";
import { api, type SustainabilityPayload } from "@/lib/api";

export const Route = createFileRoute("/sustainability")({
  loader: (): Promise<SustainabilityPayload> => api.getSustainability(),
  head: () => ({
    meta: [
      { title: "Sustainability — Our Commitments & Impact | NBM International" },
      {
        name: "description",
        content:
          "Our sustainability commitments, frameworks, SDG alignment and annual impact reporting at NBM International.",
      },
      { property: "og:title", content: "Sustainability at NBM International" },
      {
        property: "og:description",
        content: "Net-Zero by 2045, SBTi-aligned, GRI-reported. See our impact and download the latest reports.",
      },
    ],
  }),
  errorComponent: ({ error }) => (
    <div className="container-edge pt-40 pb-24">
      <h1 className="font-display text-3xl text-forest-deep">Could not load page</h1>
      <p className="mt-3 text-foreground/70">{error.message}</p>
    </div>
  ),
  component: SustainabilityPage,
});

function SustainabilityPage() {
  const data = Route.useLoaderData();

  return (
    <>
      <section className="pt-40 pb-20 md:pt-48 md:pb-28 bg-gradient-forest text-cream relative overflow-hidden">
        <img src={heroImg} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-deep/45 via-forest-deep/35 to-forest-deep/85" />
        <div className="absolute inset-0 bg-noise opacity-30" />
        <div className="container-edge relative max-w-5xl">
          <p className="text-xs uppercase tracking-[0.3em] text-leaf">Sustainability</p>
          <h1 className="mt-5 font-display text-5xl md:text-7xl leading-[1.02] text-balance">
            <span className="text-leaf">Sustainability</span> {data.intro.headline}
          </h1>
          <p className="mt-7 max-w-2xl text-lg text-cream/80 leading-relaxed text-pretty">
            {data.intro.body}
          </p>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-edge">
          <SectionHeading
            eyebrow="Impact at a glance"
            title={<>Numbers that <em className="font-display italic text-clay">matter</em>.</>}
          />
          <div className="mt-12 grid gap-px bg-border rounded-2xl overflow-hidden md:grid-cols-2 lg:grid-cols-4">
            {data.impact.map((s : any) => (
              <div key={s.label} className="bg-cream p-8">
                <p className="font-display text-5xl text-forest-deep">{s.value}</p>
                <p className="mt-3 text-sm text-foreground/65 leading-relaxed">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-sand/40">
        <div className="container-edge grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Our commitments"
              title={<>Promises we <em className="font-display italic text-clay">measure</em>.</>}
              description="Each commitment has a published baseline, target year and an executive sponsor."
            />
          </div>
          <ul className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
            {data.commitments.map((c : any, i : number) => (
              <motion.li
                key={c.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: i * 0.06, duration: 0.5 }}
                className="rounded-2xl bg-cream border border-border/60 p-6 hover-lift"
              >
                <Target className="h-5 w-5 text-clay" />
                <h3 className="mt-4 font-display text-xl text-forest-deep">{c.title}</h3>
                <p className="mt-2 text-sm text-foreground/65 leading-relaxed">{c.body}</p>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-edge grid gap-14 lg:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-clay">Frameworks we report to</p>
            <h2 className="mt-4 font-display text-3xl md:text-4xl text-forest-deep">
              Built on the world's leading standards.
            </h2>
            <ul className="mt-8 flex flex-wrap gap-2.5">
              {data.frameworks.map((f : any) => (
                <li
                  key={f}
                  className="rounded-full border border-forest-deep/20 bg-card px-4 py-2 text-sm text-forest-deep"
                >
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-clay">SDGs we support</p>
            <h2 className="mt-4 font-display text-3xl md:text-4xl text-forest-deep">
              UN Sustainable Development Goals.
            </h2>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {data.sdgs.map((s : any) => (
                <li
                  key={s.code}
                  className="flex items-center gap-3 rounded-xl border border-border/60 bg-card p-4"
                >
                  <Globe2 className="h-5 w-5 text-forest" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-clay">{s.code}</p>
                    <p className="text-sm text-forest-deep">{s.title}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-sand/40">
        <div className="container-edge">
          <SectionHeading
            eyebrow="Reports & disclosures"
            title={<>Read the <em className="font-display italic text-clay">full story</em>.</>}
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {data.reports.map((r : any) => (
              <div
                key={r.title}
                className="rounded-2xl bg-cream border border-border/60 p-6 flex flex-col hover-lift"
              >
                <Leaf className="h-6 w-6 text-forest" />
                <p className="mt-4 text-xs uppercase tracking-[0.25em] text-clay">{r.year}</p>
                <h3 className="mt-2 font-display text-xl text-forest-deep leading-tight">{r.title}</h3>
                <p className="mt-3 text-sm text-foreground/65 leading-relaxed flex-1">{r.summary}</p>
                <div className="mt-5 flex items-center justify-between">
                  <span className="text-xs text-foreground/55">PDF · {r.size}</span>
                  <Button size="sm" variant="outline" className="rounded-full border-forest-deep/30">
                    <Download className="h-4 w-4 mr-1.5" /> Download
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-edge">
          <div className="rounded-3xl bg-gradient-forest text-cream p-10 md:p-14 relative overflow-hidden">
            <div className="absolute inset-0 bg-noise opacity-25" />
            <div className="relative grid gap-8 md:grid-cols-2 items-center">
              <h3 className="font-display text-3xl md:text-4xl leading-tight">
                Partner with us on your sustainability journey.
              </h3>
              <div className="md:justify-self-end">
                <Button asChild size="lg" className="rounded-full bg-cream text-forest-deep hover:bg-leaf h-12 px-7">
                  <Link to="/contact">Start the conversation <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
