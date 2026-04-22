import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Target, Eye, Heart, Globe2 } from "lucide-react";
import aboutImg from "@/assets/about-sapling.jpg";
import heroImg from "@/assets/hero-forest.jpg";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/site/SectionHeading";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About NBM International — ESG Assurance Since 2016" },
      {
        name: "description",
        content:
          "Headquartered in Dhaka, NBM International serves brands across 7+ countries with independent ESG audit, certification and sustainability services.",
      },
      { property: "og:title", content: "About NBM International" },
      {
        property: "og:description",
        content:
          "An independent ESG assurance company founded in 2016, with 20+ experts serving global supply chains.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <section className="relative pt-40 pb-16 md:pt-48 md:pb-24 overflow-hidden">
        <img src={heroImg} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-deep/45 via-forest-deep/35 to-forest-deep/85" />
        <div className="absolute inset-0 bg-noise opacity-30" />
        <div className="container-edge relative max-w-5xl">
          <p className="text-xs uppercase tracking-[0.3em] text-leaf">About NBM</p>
          <h1 className="mt-5 font-display text-5xl md:text-7xl text-cream leading-[1.02] text-balance">
            An independent voice for <em className="not-italic italic text-leaf">responsible</em> business.
          </h1>
          <p className="mt-7 max-w-2xl text-lg text-cream/80 leading-relaxed text-pretty">
            NBM International Ltd. is an independent audit, inspection and certification company in
            the ESG domain — Environment, Social and Governance. We deliver one-stop services that
            drive measurable, lasting impact.
          </p>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-edge grid gap-16 lg:grid-cols-2 items-center">
          <div className="aspect-[4/5] overflow-hidden rounded-2xl shadow-elegant">
            <img src={aboutImg} alt="Sapling held in hands" loading="lazy" className="h-full w-full object-cover" width={1280} height={1280} />
          </div>
          <div>
            <SectionHeading
              eyebrow="Our story"
              title={<>Nine years building <em className="font-display italic text-clay">trust</em> across supply chains.</>}
              description="Founded in 2016 and formally incorporated in 2023, NBM International grew out of a simple conviction: that supply chains can be transparent, ethical and profitable at the same time. From our Dhaka headquarters, our 20+ experts serve clients in more than seven countries — including 11 corporate partners that rely on us as a trusted due-diligence partner."
            />
            <div className="mt-8 space-y-5 text-foreground/75 leading-relaxed">
              <p>
                We work shoulder-to-shoulder with brands, retailers and manufacturers across South
                and Southeast Asia, helping them navigate complex regulation, evolving standards
                and rising stakeholder expectations.
              </p>
              <p>
                Our mission is to enhance ESG competitiveness — and to make every supply chain we
                touch a little more transparent, a little more humane, a little more ready for the
                future.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-sand/40">
        <div className="container-edge">
          <SectionHeading eyebrow="What guides us" title="Mission, vision & values" align="center" />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              { icon: Target, title: "Our Mission", text: "To enhance ESG competitiveness for brands and retailers, building transparent and reliable supply chains." },
              { icon: Eye, title: "Our Vision", text: "A global economy where responsibility is the default — measurable, verified and continuously improving." },
              { icon: Heart, title: "Our Values", text: "Independence, integrity, expertise and care — for our clients, communities and the planet." },
            ].map((v) => (
              <div key={v.title} className="bg-cream rounded-2xl p-8 shadow-soft hover-lift">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-forest-deep text-cream">
                  <v.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-2xl text-forest-deep">{v.title}</h3>
                <p className="mt-3 text-foreground/70 leading-relaxed">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-edge">
          <div className="grid gap-10 md:grid-cols-4">
            {[
              { v: "2016", l: "Founded" },
              { v: "20+", l: "Industry experts" },
              { v: "7", l: "Countries served" },
              { v: "11", l: "Corporate clients" },
            ].map((s) => (
              <div key={s.l} className="border-t-2 border-clay pt-5">
                <p className="font-display text-5xl text-forest-deep">{s.v}</p>
                <p className="mt-2 text-sm text-foreground/65">{s.l}</p>
              </div>
            ))}
          </div>

          <div className="mt-20 rounded-3xl bg-gradient-forest text-cream p-10 md:p-14 relative overflow-hidden">
            <div className="absolute inset-0 bg-noise opacity-25" />
            <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="flex items-start gap-5 max-w-2xl">
                <Globe2 className="h-10 w-10 text-leaf shrink-0" />
                <p className="font-display text-2xl md:text-3xl leading-tight">
                  Our coverage spans South & Southeast Asia — Bangladesh, India, Pakistan, Sri Lanka, Vietnam, Cambodia and beyond.
                </p>
              </div>
              <Button asChild className="rounded-full bg-cream text-forest-deep hover:bg-leaf h-12 px-7">
                <Link to="/contact">Work with us <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
