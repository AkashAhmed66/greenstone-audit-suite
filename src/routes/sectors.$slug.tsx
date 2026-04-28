import { createFileRoute, Link, useParams } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, AlertTriangle, Lightbulb } from "lucide-react";
import heroImg from "@/assets/hero-forest.jpg";
import consumerGoods from "@/assets/sector_picture/Consumer goods and retail.jpg";
import foodBeverage from "@/assets/sector_picture/Food and Beverage.jpg";
import financialServices from "@/assets/sector_picture/Financial and Professional Services.jpg";
import energyRenewables from "@/assets/sector_picture/Energy and Renewables.jpg";
import transportation from "@/assets/sector_picture/Transportation and Mobility.jpg";
import technology from "@/assets/sector_picture/Technology and Telecommunications.jpg";
import construction from "@/assets/sector_picture/Construction and Engineering.jpg";
import healthcare from "@/assets/sector_picture/Healthcare and Medical.jpg";
import marineShipping from "@/assets/sector_picture/Marine and Shipping.jpg";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/site/SectionHeading";
import { sectors } from "@/lib/sectors";

const sectorImages: Record<string, string> = {
  "consumer-goods-and-retail": consumerGoods,
  "food-and-beverage": foodBeverage,
  "financial-professional-services": financialServices,
  "energy-renewables": energyRenewables,
  "transportation-mobility": transportation,
  "technology-telecommunications": technology,
  "construction-engineering": construction,
  "healthcare-medical": healthcare,
  "marine-shipping": marineShipping,
};

export const Route = createFileRoute("/sectors/$slug")({
  head: ({ params }) => {
    const sector = sectors[params.slug];
    return {
      meta: [
        { title: `${sector?.name || "Sector"} — NBM International` },
        { name: "description", content: sector?.subtitle || "NBM International sector expertise" },
      ],
    };
  },
  component: SectorPage,
});

function SectorPage() {
  const { slug } = useParams({ from: "/sectors/$slug" });
  const sector = sectors[slug];

  if (!sector) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-display text-4xl text-forest-deep">Sector not found</h1>
          <Link to="/sectors" className="mt-6 inline-block">
            <Button variant="outline" className="rounded-full">
              Back to Sectors <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* HERO SECTION */}
      <section className="relative pt-40 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <img src={sectorImages[sector.slug]} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-deep/50 via-forest-deep/40 to-forest-deep/90" />
        <div className="absolute inset-0 bg-noise opacity-30" />
        <div className="container-edge relative max-w-6xl">
          <Link to="/sectors" className="inline-flex items-center gap-2 text-sm text-cream/80 hover:text-cream mb-8 transition-colors">
            <ArrowRight className="h-4 w-4 rotate-180" /> Back to Sectors
          </Link>
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-leaf">Sector</p>
            <h1 className="mt-5 font-display text-5xl md:text-7xl text-cream leading-[1.02] text-balance">
              {sector.name}
            </h1>
            <p className="mt-7 max-w-3xl text-xl text-cream/90 leading-relaxed text-pretty">
              {sector.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* OVERVIEW SECTION */}
      <section className="py-20 md:py-28">
        <div className="container-edge max-w-6xl">
          <div className="grid gap-12 lg:grid-cols-12 items-start">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="Overview"
                title={<>Understanding the <em className="font-display italic text-clay">{sector.name}</em> landscape</>}
              />
              <p className="mt-8 text-lg text-foreground/80 leading-relaxed">
                {sector.description}
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-gradient-to-br from-forest-deep/5 to-clay/5 border border-border/40 p-8 md:p-10 sticky top-20">
                <p className="text-xs uppercase tracking-[0.28em] text-clay font-semibold mb-4">Key Advantages</p>
                <div className="space-y-4">
                  {sector.keyPoints.slice(0, 4).map((point, index) => (
                    <motion.div
                      key={point}
                      initial={{ opacity: 0, x: 16 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{ delay: index * 0.1, duration: 0.5 }}
                      className="flex gap-3 items-start"
                    >
                      <div className="h-6 w-6 rounded-full bg-forest-deep text-cream flex items-center justify-center flex-shrink-0 mt-0.5">
                        <CheckCircle2 className="h-4 w-4" />
                      </div>
                      <span className="text-sm font-medium text-forest-deep leading-snug">{point}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STRENGTHS SECTION */}
      <section className="py-20 md:py-28 bg-sand/40">
        <div className="container-edge max-w-6xl">
          <SectionHeading
            eyebrow="Our Strengths"
            title={<>Why NBM excels in <em className="font-display italic text-clay">this sector</em></>}
            align="center"
          />

          <div className="mt-16 grid gap-6 md:grid-cols-2">
            {sector.keyPoints.map((point, index) => (
              <motion.div
                key={point}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: index * 0.06, duration: 0.6 }}
                className="group rounded-2xl border border-border/60 bg-cream shadow-soft hover:shadow-elegant hover:border-clay/40 transition-all p-8 flex gap-6 items-start"
              >
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-forest-deep/10 text-forest-deep group-hover:bg-clay/10 group-hover:text-clay transition-all flex-shrink-0">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <div className="flex-1">
                  <h3 className="font-display text-lg text-forest-deep leading-tight">{point.split(' ').slice(0, 4).join(' ')}</h3>
                  <p className="mt-2 text-sm text-foreground/70">{point}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CHALLENGES SECTION */}
      <section className="py-20 md:py-28">
        <div className="container-edge max-w-6xl">
          <SectionHeading
            eyebrow="Sector Challenges"
            title={<>Common obstacles <em className="font-display italic text-clay">{sector.name}</em> organizations face</>}
            align="center"
          />

          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {sector.challenges.map((challenge, index) => (
              <motion.div
                key={challenge}
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: index * 0.05, duration: 0.5 }}
                className="group rounded-2xl border border-amber-200/60 bg-gradient-to-br from-amber-50 to-orange-50 p-8 hover:border-amber-400/60 hover:shadow-soft transition-all flex gap-4 items-start"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-amber-700 group-hover:bg-amber-200 transition-all flex-shrink-0">
                  <AlertTriangle className="h-6 w-6" />
                </div>
                <p className="text-sm font-medium text-amber-900 leading-relaxed pt-1">{challenge}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SOLUTIONS SECTION */}
      <section className="py-20 md:py-28 bg-sand/30">
        <div className="container-edge max-w-6xl">
          <SectionHeading
            eyebrow="Our Proven Solutions"
            title={<>How NBM helps your <em className="font-display italic text-clay">organization succeed</em></>}
            description="We combine industry expertise with innovative solutions to address your sector's unique requirements."
            align="center"
          />

          <div className="mt-16 grid gap-6 md:grid-cols-2">
            {sector.solutions.map((solution, index) => (
              <motion.div
                key={solution}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: index * 0.08, duration: 0.6 }}
                className="group relative rounded-2xl border border-border/60 bg-cream shadow-soft hover:shadow-elegant hover:border-clay/40 transition-all p-8 overflow-hidden flex gap-6 items-start"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-forest-deep/0 to-forest-deep/5 group-hover:from-forest-deep/5 group-hover:to-forest-deep/10 transition-all" />
                <div className="relative">
                  <div className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-forest-deep text-cream flex-shrink-0">
                    <Lightbulb className="h-7 w-7" />
                  </div>
                </div>
                <p className="text-base font-semibold text-forest-deep leading-snug group-hover:text-clay transition-colors pt-1">{solution}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-20 md:py-28 bg-gradient-forest text-cream relative overflow-hidden">
        <div className="absolute inset-0 bg-noise opacity-25" />
        <div className="container-edge relative max-w-6xl">
          <div className="grid gap-16 lg:grid-cols-2 items-center">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7 }}
            >
              <p className="text-xs uppercase tracking-[0.3em] text-leaf mb-6">Ready to Transform</p>
              <h2 className="font-display text-4xl md:text-5xl leading-[1.1] text-balance mb-6">
                {sector.cta}
              </h2>
              <p className="text-lg text-cream/85 leading-relaxed mb-8">
                Our sector-specialized team is ready to help you navigate compliance requirements, optimize operations, and build sustainable competitive advantage.
              </p>

              <div className="space-y-4 mb-10">
                {[
                  { title: "Assessment", desc: "Comprehensive sector analysis" },
                  { title: "Strategy", desc: "Tailored compliance roadmap" },
                  { title: "Implementation", desc: "End-to-end support & training" }
                ].map((item, index) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    className="flex gap-3 items-start"
                  >
                    <div className="h-8 w-8 rounded-full bg-leaf/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckCircle2 className="h-5 w-5 text-leaf" />
                    </div>
                    <div>
                      <p className="font-semibold text-cream">{item.title}</p>
                      <p className="text-sm text-cream/70">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <Button asChild size="lg" className="rounded-full bg-cream text-forest-deep hover:bg-leaf h-12 px-8 text-base font-semibold">
                <Link to="/contact">
                  Start your journey <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7 }}
              className="relative"
            >
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "Sector Focus", value: sector.name.split(" ").length > 2 ? sector.name.split(" ").slice(0, 2).join(" ") : sector.name },
                  { label: "Service Model", value: "Full Stack" },
                  { label: "Response Time", value: "24 Hours" },
                  { label: "Coverage", value: "Global" }
                ].map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    className="rounded-2xl border border-cream/20 bg-cream/10 backdrop-blur p-6 text-center hover:bg-cream/15 transition-all"
                  >
                    <p className="text-xs uppercase tracking-[0.2em] text-cream/60 mb-3">{item.label}</p>
                    <p className="font-display text-2xl text-cream font-semibold">{item.value}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* RELATED SECTORS */}
      <section className="py-20 md:py-28">
        <div className="container-edge max-w-6xl">
          <SectionHeading
            eyebrow="Explore More"
            title="Related sectors we serve"
            align="center"
          />

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {Object.values(sectors)
              .filter(s => s.slug !== slug)
              .slice(0, 3)
              .map((otherSector, index) => (
                <motion.div
                  key={otherSector.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                >
                  <Link to={`/sectors/${otherSector.slug}`} className="group h-full block">
                    <div className="relative rounded-2xl overflow-hidden border border-border/60 bg-cream shadow-soft hover:shadow-elegant hover:border-clay/30 transition-all h-full">
                      <div className="relative aspect-video overflow-hidden bg-sand/30">
                        <img
                          src={sectorImages[otherSector.slug]}
                          alt={otherSector.name}
                          className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/60 to-transparent" />
                      </div>
                      <div className="p-6">
                        <p className="font-display text-lg text-forest-deep group-hover:text-clay transition-colors">
                          {otherSector.name}
                        </p>
                        <p className="mt-2 text-xs text-foreground/60 line-clamp-2 leading-snug">
                          {otherSector.subtitle}
                        </p>
                        <div className="mt-4 flex items-center gap-1 text-sm font-medium text-forest-deep group-hover:text-clay transition-colors">
                          Explore <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
          </div>

          <div className="mt-12 text-center">
            <Link to="/sectors">
              <Button variant="outline" size="lg" className="rounded-full border-forest-deep text-forest-deep hover:bg-sand/20">
                View all sectors <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
