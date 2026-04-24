import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Building2, Factory, ShoppingBag, Users2 } from "lucide-react";
import heroImg from "@/assets/hero-forest.jpg";
import aboutImg from "@/assets/about-sapling.jpg";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/button";

const collaborationTracks = [
  {
    icon: ShoppingBag,
    title: "Brands and Retailers: Social Responsibility",
    description:
      "NBM International Ltd. social responsibility programs are tailored to each buyer's supply chain profile. We segment portfolios by influence, risk, and capability, then build layered programs combining audits, eLearning, KPI monitoring, and in-depth capacity building to improve outcomes and ROI.",
  },
  {
    icon: Building2,
    title: "Suppliers: Ownership",
    description:
      "Our Supplier Ownership program helps suppliers move from reactive fire-fighting to proactive improvement. By understanding factory portfolios and expected returns from social compliance investment, suppliers can reduce cost, improve performance, and differentiate in the market.",
  },
  {
    icon: Factory,
    title: "Factories: Improvement",
    description:
      "For priority factories facing persistent compliance challenges, we run 6 or 12 month improvement engagements with business reviews, root-cause workplans, KPI rollout, and monthly support visits. The blend of training, consulting, and coaching drives measurable and sustained change.",
  },
  {
    icon: Users2,
    title: "Workers: Engagement",
    description:
      "We design worker engagement programs that combine training, surveys, worker-management dialogue, and practical technology to strengthen communication and retention. We help management treat workers as strategic assets, not commodities.",
  },
];

export const Route = createFileRoute("/who-we-work-with")({
  head: () => ({
    meta: [
      { title: "Who We Work With — NBM International" },
      {
        name: "description",
        content:
          "How NBM International collaborates with brands, suppliers, factories, and workers to improve social compliance and sustainability outcomes.",
      },
      { property: "og:title", content: "Who We Work With at NBM International" },
      {
        property: "og:description",
        content:
          "Explore our collaboration model across the value chain to create sustainable and responsible supply chains.",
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
            Building Strong Partnerships Across the <em className="not-italic italic text-leaf">Value Chain</em>.
          </h1>
          <p className="mt-7 max-w-2xl text-lg text-cream/80 leading-relaxed text-pretty">
            We emphasize deep collaboration with clients and partners to create meaningful impact in sustainability and
            supply chain performance.
          </p>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-edge grid gap-14 lg:grid-cols-[1.05fr_0.95fr] items-center">
          <div>
            <SectionHeading
              eyebrow="Welcome"
              title={
                <>
                  Welcome to <em className="font-display italic text-clay">NBM International Ltd.</em>
                </>
              }
            />
            <p className="mt-6 text-foreground/75 leading-relaxed">
              Our collaboration model recognizes that every actor in the value chain has different constraints,
              incentives, and opportunities. We combine assessment, advisory, training, and implementation support to
              help each group drive measurable progress.
            </p>
          </div>
          <div className="aspect-[4/5] overflow-hidden rounded-2xl shadow-elegant">
            <img
              src={aboutImg}
              alt="Sustainability-focused collaboration"
              loading="lazy"
              className="h-full w-full object-cover"
              width={1280}
              height={1280}
            />
          </div>
        </div>
      </section>

      <section className="py-10 md:py-16 bg-sand/40">
        <div className="container-edge">
          <SectionHeading
            eyebrow="Who We Work With"
            title="Targeted Programs for Each Stakeholder Group"
            description="From brand portfolios to factory-level transformation, our programs are designed to create ownership, accountability, and long-term improvement."
            align="center"
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {collaborationTracks.map((track) => (
              <article key={track.title} className="rounded-2xl border border-border/60 bg-cream p-8 shadow-soft hover-lift">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-forest-deep text-cream">
                  <track.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-2xl text-forest-deep">{track.title}</h3>
                <p className="mt-3 text-foreground/75 leading-relaxed">{track.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10 md:py-16">
        <div className="container-edge">
          <div className="rounded-3xl bg-gradient-forest text-cream p-10 md:p-14 relative overflow-hidden">
            <div className="absolute inset-0 bg-noise opacity-25" />
            <div className="relative flex flex-col items-center text-center">
              <h2 className="font-display text-3xl md:text-4xl">Let's Improve Your Supply Chain Outcomes</h2>
              <p className="mt-4 max-w-2xl text-lg text-cream/80">
                Whether you are a brand, supplier, factory, or implementation partner, we can help you design a
                practical roadmap for social and environmental performance.
              </p>
              <Button asChild className="mt-8 rounded-full bg-cream text-forest-deep hover:bg-leaf h-12 px-7 w-fit">
                <Link to="/contact">
                  Start a Conversation <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
