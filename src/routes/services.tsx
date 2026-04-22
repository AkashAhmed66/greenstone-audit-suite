import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/button";
import { services } from "@/components/site/services-data";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Audit, Certification, Reporting & Training | NBM International" },
      {
        name: "description",
        content:
          "Audit & verification, ISO certification, GRI sustainability reporting and capacity-building training delivered by NBM International.",
      },
      { property: "og:title", content: "NBM Services — ESG Audit, Certification & Reporting" },
      {
        property: "og:description",
        content:
          "Independent assurance services that help global brands meet ESG standards and build resilient supply chains.",
      },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <section className="pt-40 pb-16 md:pt-48 md:pb-24 bg-sand/40">
        <div className="container-edge max-w-5xl">
          <p className="text-xs uppercase tracking-[0.3em] text-clay">Our services</p>
          <h1 className="mt-5 font-display text-5xl md:text-7xl text-forest-deep leading-[1.02] text-balance">
            One partner. <em className="not-italic italic text-clay">Four practices.</em> Every step of the ESG journey.
          </h1>
          <p className="mt-7 max-w-2xl text-lg text-foreground/70 leading-relaxed text-pretty">
            From compliance audits to investor-grade reporting, NBM delivers end-to-end assurance
            that helps you meet — and exceed — global standards.
          </p>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-edge space-y-28">
          {services.map((s, i) => (
            <article key={s.slug} id={s.slug} className="scroll-mt-28 grid gap-12 lg:grid-cols-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7 }}
                className={`lg:col-span-6 ${i % 2 === 1 ? "lg:order-2" : ""}`}
              >
                <div className="aspect-[4/3] overflow-hidden rounded-2xl shadow-elegant">
                  <img src={s.image} alt={s.title} loading="lazy" className="h-full w-full object-cover" width={1280} height={960} />
                </div>
              </motion.div>
              <div className={`lg:col-span-6 ${i % 2 === 1 ? "lg:order-1 lg:pr-10" : "lg:pl-10"}`}>
                <p className="text-xs uppercase tracking-[0.3em] text-clay">0{i + 1} — Service</p>
                <h2 className="mt-4 font-display text-4xl md:text-5xl text-forest-deep leading-[1.05] text-balance">{s.title}</h2>
                <p className="mt-5 text-foreground/75 leading-relaxed text-pretty">{s.description}</p>
                <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                  {s.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm">
                      <CheckCircle2 className="h-5 w-5 text-forest mt-0.5 shrink-0" />
                      <span className="text-foreground/80">{f}</span>
                    </li>
                  ))}
                </ul>
                <Button asChild className="mt-8 rounded-full bg-forest-deep text-cream hover:bg-forest h-11 px-6">
                  <Link to="/contact">Request a quote <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </div>
            </article>
          ))}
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
              { n: "02", t: "Plan", d: "A tailored audit / certification roadmap with clear milestones." },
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
        </div>
      </section>
    </>
  );
}
