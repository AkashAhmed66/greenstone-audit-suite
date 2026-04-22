import { createFileRoute } from "@tanstack/react-router";
import { Shirt, Factory, Wheat, Hammer, Cpu, Truck } from "lucide-react";
import heroImg from "@/assets/hero-forest.jpg";
import { SectionHeading } from "@/components/site/SectionHeading";

export const Route = createFileRoute("/industries")({
  head: () => ({
    meta: [
      { title: "Industries we serve — NBM International" },
      {
        name: "description",
        content:
          "NBM partners with apparel, manufacturing, agriculture, electronics, logistics and more — building responsible supply chains across sectors.",
      },
      { property: "og:title", content: "Industries — NBM International" },
      {
        property: "og:description",
        content:
          "Sector-specific ESG assurance for apparel, manufacturing, agriculture, electronics and logistics supply chains.",
      },
    ],
  }),
  component: IndustriesPage,
});

const industries = [
  { icon: Shirt, title: "Apparel & Textile", text: "Social, environmental and chemical compliance for the world's largest textile sourcing region." },
  { icon: Factory, title: "Manufacturing", text: "Quality, safety and management-system certification for factories of every size." },
  { icon: Wheat, title: "Agriculture & Food", text: "Sustainable sourcing, fair-trade and food-safety verification across crops and commodities." },
  { icon: Hammer, title: "Construction", text: "Health, safety and environmental audits for projects and contractor networks." },
  { icon: Cpu, title: "Electronics", text: "Responsible-minerals, RBA and security audits for electronics supply chains." },
  { icon: Truck, title: "Logistics & Trade", text: "C-TPAT, security and trade-compliance assessments for global shippers." },
];

function IndustriesPage() {
  return (
    <>
      <section className="relative pt-40 pb-16 md:pt-48 md:pb-24 overflow-hidden">
        <img src={heroImg} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-deep/45 via-forest-deep/35 to-forest-deep/85" />
        <div className="absolute inset-0 bg-noise opacity-30" />
        <div className="container-edge relative max-w-5xl">
          <p className="text-xs uppercase tracking-[0.3em] text-leaf">Industries</p>
          <h1 className="mt-5 font-display text-5xl md:text-7xl text-cream leading-[1.02] text-balance">
            Sector expertise where <em className="not-italic italic text-leaf">it matters most.</em>
          </h1>
          <p className="mt-7 max-w-2xl text-lg text-cream/80 leading-relaxed text-pretty">
            Every industry has its own risks, regulations and opportunities. Our auditors bring
            deep, sector-specific knowledge to every engagement.
          </p>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-edge">
          <div className="grid gap-px bg-border rounded-2xl overflow-hidden md:grid-cols-2 lg:grid-cols-3">
            {industries.map((i) => (
              <div key={i.title} className="bg-cream p-8 hover:bg-sand/40 transition-colors">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-forest-deep/5 text-forest-deep">
                  <i.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-2xl text-forest-deep">{i.title}</h3>
                <p className="mt-3 text-foreground/70 leading-relaxed">{i.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-forest-deep text-cream">
        <div className="container-edge">
          <SectionHeading
            eyebrow="Cross-sector"
            title={<>Whatever your sector, we bring the <em className="font-display italic text-leaf">same standards.</em></>}
            description="Independence. Technical rigour. A team that listens. The discipline that defines NBM is consistent — only the standards and the scope change."
            tone="light"
            align="center"
          />
        </div>
      </section>
    </>
  );
}
