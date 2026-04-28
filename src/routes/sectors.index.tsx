import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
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

export const Route = createFileRoute("/sectors/")({
  head: () => ({
    meta: [
      { title: "Sectors — NBM International" },
      { name: "description", content: "Explore the sectors we serve including consumer goods, food and beverage, energy, and more." },
    ],
  }),
  component: SectorsPage,
});

function SectorsPage() {
  const sectorList = Object.values(sectors);

  return (
    <>
      <section className="relative pt-40 pb-16 md:pt-48 md:pb-24 overflow-hidden">
        <img src={heroImg} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-deep/45 via-forest-deep/35 to-forest-deep/85" />
        <div className="absolute inset-0 bg-noise opacity-30" />
        <div className="container-edge relative max-w-5xl">
          <p className="text-xs uppercase tracking-[0.3em] text-leaf">Industries</p>
          <h1 className="mt-5 font-display text-5xl md:text-7xl text-cream leading-[1.02] text-balance">
            Sectors We Serve
          </h1>
          <p className="mt-7 max-w-2xl text-lg text-cream/80 leading-relaxed text-pretty">
            NBM International brings deep industry expertise and proven solutions across diverse sectors. Discover how we support your industry's ESG and compliance needs.
          </p>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="container-edge">
          <SectionHeading
            eyebrow="Our Sectors"
            title={<>Industry-Specific <em className="font-display italic text-clay">ESG Solutions</em>.</>}
            description="Each sector faces unique compliance challenges. Our specialized teams bring sector-specific expertise to help you navigate complex requirements."
            align="center"
          />

          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {sectorList.map((sector, index) => (
              <motion.div
                key={sector.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: index * 0.05, duration: 0.6 }}
              >
                <Link to={`/sectors/${sector.slug}`} className="group h-full block">
                  <div className="h-full rounded-2xl overflow-hidden border border-border/60 bg-cream shadow-soft hover:shadow-elegant hover:border-clay/30 transition-all duration-300 flex flex-col">
                    <div className="relative aspect-video overflow-hidden bg-sand/30">
                      <img
                        src={sectorImages[sector.slug]}
                        alt={sector.name}
                        className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/60 to-transparent" />
                    </div>
                    <div className="p-6 flex-grow flex flex-col">
                      <h3 className="font-display text-xl text-forest-deep group-hover:text-clay transition-colors">
                        {sector.name}
                      </h3>
                      <p className="mt-3 text-sm text-foreground/70 leading-relaxed flex-grow">
                        {sector.subtitle}
                      </p>
                      <div className="mt-5 flex items-center gap-2 text-sm font-medium text-forest-deep group-hover:text-clay transition-colors">
                        Learn more <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-sand/40 relative overflow-hidden">
        <div className="container-edge relative">
          <div className="max-w-3xl">
            <h2 className="font-display text-4xl md:text-5xl leading-tight text-balance text-forest-deep">
              Can't find your sector?
            </h2>
            <p className="mt-5 text-foreground/70 text-lg leading-relaxed">
              NBM International serves many industries and sectors. If you don't see yours listed here, contact our team to discuss how we can support your organization.
            </p>
            <Button asChild size="lg" className="mt-8 rounded-full bg-forest-deep text-cream hover:bg-forest h-12 px-7">
              <Link to="/contact">Get in touch <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
