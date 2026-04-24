import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Target, Eye, Heart, Globe2, CalendarDays, Users, Building2 } from "lucide-react";
import aboutImg from "@/assets/about-sapling.jpg";
import heroImg from "@/assets/hero-forest.jpg";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/site/SectionHeading";

const serviceAreas = [
  "Assessment and Certification",
  "Advisory",
  "Environmental Sustainability",
  "Training & Capacity Building",
  "Digital Transformation",
  "Account, Fin and Corporate Services",
  "Investment Management",
];

const missionPoints = [
  "Deliver innovative and tailored assessment, certification and advisory services that promote compliance and sustainability.",
  "Empower organizations with knowledge and skills through impactful training programs.",
  "Drive sustainable development by fostering ethical, social and environmental responsibility across industries.",
  "Build lasting partnerships based on integrity, excellence and a shared commitment to progress.",
];

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About NBM International — Assessment, Certification and Sustainability" },
      {
        name: "description",
        content:
          "NBM International delivers world-class assessment, certification, advisory and sustainability services across South and Southeast Asia.",
      },
      { property: "og:title", content: "About NBM International" },
      {
        property: "og:description",
        content:
          "Learn how NBM International helps businesses align with compliance standards and responsible business practices.",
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
          <p className="text-xs uppercase tracking-[0.3em] text-leaf">About NBM International</p>
          <h1 className="mt-5 font-display text-5xl md:text-7xl text-cream leading-[1.02] text-balance">
            Your Partner in Global Compliance and Sustainability.
          </h1>
          <p className="mt-7 max-w-2xl text-lg text-cream/80 leading-relaxed text-pretty">
            NBM International Ltd. is a global assessment and certification body, offering a comprehensive suite of services designed to help businesses navigate the complexities of global compliance and sustainability.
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
              eyebrow="Our Company Profile"
              title={<>A Global Assurance Partner Rooted in <em className="font-display italic text-clay">Quality</em>.</>}
              description="Founded in 2016 and incorporated in 2023 (C-190176/2023), NBM International is headquartered in Dhaka, Bangladesh and covers South & Southeast Asia. Our team of 30-plus industry experts supports clients in more than 7 countries, including about 11 corporate clients who trust us as a due diligence partner."
            />
            <div className="mt-8 space-y-5 text-foreground/75 leading-relaxed">
              <p>
                Our team of experts specializes in evaluating and certifying businesses across various industries, ensuring they adhere to social, environmental, and ethical standards. By bridging compliance requirements with sustainable solutions, we help clients build trust, enhance their reputation, and unlock opportunities in a rapidly evolving global marketplace.
              </p>
              <p>
                We believe that compliance and sustainability are the foundations of responsible business practices, and we are committed to enabling our clients to lead the way in building a better future.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 md:py-16 bg-sand/40">
        <div className="container-edge">
          <SectionHeading eyebrow="What We Do" title="A Spectrum of Services for a Sustainable Future" align="center" />
          <div className="mt-12 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {serviceAreas.map((area) => (
              <div key={area} className="rounded-xl border border-border/60 bg-cream px-5 py-4 text-sm font-medium text-forest-deep shadow-soft">
                {area}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-edge">
          <SectionHeading eyebrow="Our Purpose" title="Mission, Vision, and Values" align="center" />
          <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {[
              {
                icon: Target,
                title: "Our Mission",
                text: "To deliver innovative and tailored assessment, certification, and advisory services that promote compliance and sustainability.",
              },
              {
                icon: Eye,
                title: "Our Vision",
                text: "To be the leading global provider of compliance, sustainability, and advisory solutions, inspiring businesses to create a sustainable and prosperous world.",
              },
              {
                icon: Heart,
                title: "Our Values",
                text: "Integrity, excellence, and practical partnership in every engagement we undertake.",
              },
              {
                icon: Globe2,
                title: "Our Approach",
                text: "Supporting organizations with knowledge, training, and evidence-based recommendations that create long-term value.",
              },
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
          <ul className="mt-8 grid gap-3 md:grid-cols-2">
            {missionPoints.map((point) => (
              <li key={point} className="rounded-xl bg-cream border border-border/60 px-5 py-4 text-sm text-foreground/80">
                {point}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-10 md:py-16 bg-sand/40">
        <div className="container-edge">
          <div className="grid gap-10 md:grid-cols-4">
            {[
              { icon: CalendarDays, v: "2016", l: "Founded" },
              { icon: Users, v: "30+", l: "Industry experts" },
              { icon: Globe2, v: "7", l: "Countries served" },
              { icon: Building2, v: "11", l: "Corporate clients" },
            ].map((s) => (
              <div key={s.l} className="flex flex-col items-start text-left">
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-forest-deep text-cream shadow-soft">
                  <s.icon className="h-7 w-7" />
                </div>
                <div className="mt-5 h-[2px] w-full bg-clay" />
                <p className="mt-8 font-display text-5xl text-forest-deep">{s.v}</p>
                <p className="mt-2 text-sm text-foreground/65">{s.l}</p>
              </div>
            ))}
          </div>

          <div className="mt-20 rounded-3xl bg-gradient-forest text-cream p-10 md:p-14 relative overflow-hidden">
            <div className="absolute inset-0 bg-noise opacity-25" />
            <div className="relative grid gap-8 lg:grid-cols-[1.2fr_1fr] items-start">
              <div className="flex items-start gap-5 max-w-2xl">
                <Globe2 className="h-10 w-10 text-leaf shrink-0" />
                <p className="font-display text-2xl md:text-3xl leading-tight">
                  Our coverage spans South and Southeast Asia including Bangladesh, India, Pakistan,
                  Sri Lanka, Vietnam and Cambodia.
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                <Link to="/about" className="rounded-xl bg-cream/15 border border-cream/20 p-4 hover:bg-cream/20 transition-colors">
                  <p className="mt-2 font-display text-xl">About NBM</p>
                </Link>
                <Link to="/quality-and-integrity" className="rounded-xl bg-cream/15 border border-cream/20 p-4 hover:bg-cream/20 transition-colors">
                  <p className="mt-2 font-display text-xl">Quality and Integrity</p>
                </Link>
                <Link to="/who-we-work-with" className="rounded-xl bg-cream/15 border border-cream/20 p-4 hover:bg-cream/20 transition-colors">
                  <p className="mt-2 font-display text-xl">Who We Work With</p>
                </Link>
              </div>
              <Button asChild className="rounded-full bg-cream text-forest-deep hover:bg-leaf h-12 px-7 w-fit">
                <Link to="/contact">Work with us <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}