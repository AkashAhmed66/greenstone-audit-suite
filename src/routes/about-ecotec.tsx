import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Building2, Globe2, Leaf, ShieldCheck, Users } from "lucide-react";
import heroImg from "@/assets/hero-forest.jpg";
import aboutImg from "@/assets/about-sapling.jpg";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/button";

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
  "Build lasting partnerships based on integrity, excellence and shared commitment to progress.",
];

export const Route = createFileRoute("/about-ecotec")({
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
  component: AboutEcotecPage,
});

function AboutEcotecPage() {
  return (
    <>
      <section className="relative pt-40 pb-16 md:pt-48 md:pb-24 overflow-hidden">
        <img src={heroImg} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-deep/45 via-forest-deep/35 to-forest-deep/85" />
        <div className="absolute inset-0 bg-noise opacity-30" />
        <div className="container-edge relative max-w-5xl">
          <p className="text-xs uppercase tracking-[0.3em] text-leaf">About NBM International</p>
          <h1 className="mt-5 font-display text-5xl md:text-7xl text-cream leading-[1.02] text-balance">
            Welcome to <em className="not-italic italic text-leaf">NBM International Ltd.</em>
          </h1>
          <p className="mt-7 max-w-2xl text-lg text-cream/80 leading-relaxed text-pretty">
            Assessment, certification, advisory and training services designed to help businesses align with global
            compliance standards and sustainability practices.
          </p>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-edge grid gap-14 lg:grid-cols-[1fr_0.95fr] items-center">
          <div className="aspect-[4/5] overflow-hidden rounded-2xl shadow-elegant">
            <img src={aboutImg} alt="Sapling held in hands" loading="lazy" className="h-full w-full object-cover" width={1280} height={1280} />
          </div>

          <div>
            <SectionHeading
              eyebrow="Our Story"
              title={<>A global assurance partner rooted in <em className="font-display italic text-clay">quality</em>.</>}
            />
            <div className="mt-8 space-y-5 text-foreground/75 leading-relaxed">
              <p>
                At NBM International Ltd, we are dedicated to delivering world-class assessment and certification
                services to help businesses align with global compliance standards and sustainability practices. We
                specialize in assessment, certification, advisory services, sustainability solutions and training.
              </p>
              <p>
                Our team of experts specializes in evaluating and certifying businesses across industries, ensuring
                they adhere to social, environmental and ethical standards. By bridging the gap between compliance
                requirements and sustainable solutions, we help our clients build trust and enhance reputation.
              </p>
              <p>
                Founded in 2016 and incorporated in 2023 (C-190176/2023), NBM International Ltd. has 10 years of
                experience. We are headquartered in Dhaka, Bangladesh and cover South and Southeast Asia.
              </p>
              <p>
                Our motto is <strong>"Be Responsible, Be Sustainable!"</strong>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-sand/40">
        <div className="container-edge">
          <SectionHeading eyebrow="What We Do" title="A comprehensive range of services" align="center" />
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
          <SectionHeading eyebrow="Purpose" title="Vision and Mission" align="center" />
          <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {[
              { icon: ShieldCheck, title: "Integrity", text: "Trust, transparency and impartiality in every engagement." },
              { icon: Users, title: "Partnership", text: "Long-term collaboration grounded in shared progress." },
              { icon: Globe2, title: "Impact", text: "Driving sustainable development across industries." },
              { icon: Building2, title: "Expertise", text: "Assessment, certification, advisory and training depth." },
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

      <section className="py-10 md:py-16">
        <div className="container-edge">
          <div className="rounded-3xl bg-gradient-forest text-cream p-10 md:p-14 relative overflow-hidden">
            <div className="absolute inset-0 bg-noise opacity-25" />
            <div className="relative grid gap-8 lg:grid-cols-[1.2fr_1fr] items-center">
              <h3 className="font-display text-3xl md:text-4xl leading-tight">Work with us to build better systems.</h3>
              <div className="lg:justify-self-end">
                <Button asChild className="rounded-full bg-cream text-forest-deep hover:bg-leaf h-12 px-7">
                  <Link to="/contact">Contact us <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
