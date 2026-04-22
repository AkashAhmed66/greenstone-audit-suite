import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import heroImg from "@/assets/hero-forest.jpg";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/button";

const sectors = [
  { name: "Apparel & Textiles", count: "210+ facilities" },
  { name: "Footwear & Leather", count: "48 facilities" },
  { name: "Home Textiles", count: "32 facilities" },
  { name: "Electronics & Hardgoods", count: "26 facilities" },
  { name: "Food & Agriculture", count: "19 facilities" },
  { name: "Logistics & Warehousing", count: "14 facilities" },
];

const partners = [
  "Global Apparel Brands",
  "European Retailers",
  "North-American Importers",
  "Sustainability NGOs",
  "Multilateral Development Banks",
  "Industry Associations",
];

export const Route = createFileRoute("/about/who-we-work-with")({
  head: () => ({
    meta: [
      { title: "Who We Work With — NBM International" },
      {
        name: "description",
        content:
          "Brands, retailers, manufacturers and multilaterals that trust NBM as a due-diligence partner.",
      },
      { property: "og:title", content: "Who We Work With | NBM International" },
      {
        property: "og:description",
        content: "Sectors, partners and the breadth of our supply-chain assurance footprint.",
      },
    ],
  }),
  component: WhoWeWorkWithPage,
});

function WhoWeWorkWithPage() {
  return (
    <>
      <section className="relative pt-40 pb-16 md:pt-48 md:pb-24 overflow-hidden">
        <img src={heroImg} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-deep/45 via-forest-deep/35 to-forest-deep/85" />
        <div className="absolute inset-0 bg-noise opacity-30" />
        <div className="container-edge relative max-w-5xl">
          <Link to="/about" className="text-xs uppercase tracking-[0.3em] text-leaf hover:text-cream">
            ← About NBM
          </Link>
          <h1 className="mt-6 font-display text-5xl md:text-7xl text-cream leading-[1.02] text-balance">
            Who we <em className="not-italic italic text-leaf">work with</em>.
          </h1>
          <p className="mt-7 max-w-2xl text-lg text-cream/80 leading-relaxed text-pretty">
            From global apparel brands to multilateral institutions, our work spans the organisations
            that shape responsible commerce in South and Southeast Asia.
          </p>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-edge">
          <SectionHeading
            eyebrow="Sectors we serve"
            title={<>Deep expertise across <em className="font-display italic text-clay">complex</em> supply chains.</>}
          />
          <div className="mt-12 grid gap-px bg-border rounded-2xl overflow-hidden md:grid-cols-2 lg:grid-cols-3">
            {sectors.map((s, i) => (
              <motion.div
                key={s.name}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: i * 0.04, duration: 0.4 }}
                className="bg-cream p-7 hover:bg-sand/50 transition-colors"
              >
                <p className="font-display text-2xl text-forest-deep">{s.name}</p>
                <p className="mt-2 text-sm text-clay">{s.count}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-sand/40">
        <div className="container-edge grid gap-12 lg:grid-cols-2 items-center">
          <SectionHeading
            eyebrow="Partner ecosystem"
            title={<>The <em className="font-display italic text-clay">community</em> we serve.</>}
            description="We work alongside the brands, NGOs and institutions driving the global ESG agenda."
          />
          <ul className="grid gap-3 sm:grid-cols-2">
            {partners.map((p) => (
              <li
                key={p}
                className="rounded-xl bg-cream border border-border/60 px-5 py-4 text-sm font-medium text-forest-deep"
              >
                {p}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-edge">
          <div className="rounded-3xl bg-gradient-forest text-cream p-10 md:p-14 relative overflow-hidden">
            <div className="absolute inset-0 bg-noise opacity-25" />
            <div className="relative grid gap-8 md:grid-cols-2 items-center">
              <h3 className="font-display text-3xl md:text-4xl leading-tight">
                Become an NBM partner.
              </h3>
              <div className="md:justify-self-end">
                <Button asChild size="lg" className="rounded-full bg-cream text-forest-deep hover:bg-leaf h-12 px-7">
                  <Link to="/contact">Open a conversation <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
