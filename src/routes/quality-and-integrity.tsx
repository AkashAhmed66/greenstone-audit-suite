import { createFileRoute, Link } from "@tanstack/react-router";
import { ShieldCheck, Scale, Eye, ArrowRight } from "lucide-react";
import heroImg from "@/assets/hero-forest.jpg";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/button";

const policyAreas = [
  "Impartiality when carrying out services and providing professional opinions",
  "Avoiding conflicts of interest to keep activities impartial and nondiscriminatory",
  "Each member of the team signing the NBM International Ltd. code of Ethics",
  "EthicsPoints hotline as a confidential reporting tool for illegal, unethical or improper conduct",
  "Secure website reporting that protects anonymity",
  "Defined internal review process for every allegation to maintain consistency across operations",
];

export const Route = createFileRoute("/quality-and-integrity")({
  head: () => ({
    meta: [
      { title: "Quality & Integrity — NBM International" },
      {
        name: "description",
        content:
          "NBM International's quality, impartiality and ethics commitments, including reporting and internal review practices.",
      },
      { property: "og:title", content: "Quality & Integrity at NBM International" },
      {
        property: "og:description",
        content: "Our independence policy, code of conduct, complaints process and governance commitments.",
      },
    ],
  }),
  component: QualityIntegrityPage,
});

function QualityIntegrityPage() {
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
            Upholding Quality and Unwavering <em className="not-italic italic text-leaf">Integrity</em>.
          </h1>
          <p className="mt-7 max-w-2xl text-lg text-cream/80 leading-relaxed text-pretty">
            At NBM International, our commitment to quality and integrity is the cornerstone of our operations. We believe that trust is earned through transparency, impartiality, and a steadfast dedication to ethical conduct.
          </p>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-edge">
          <SectionHeading
            eyebrow="Our Principles"
            title={<>Core Commitments Behind Our <em className="font-display italic text-clay">Quality Framework</em>.</>}
            align="center"
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: ShieldCheck,
                title: "Impartiality",
                text: "We are fully committed to impartiality when carrying out services and providing professional opinions. Our independence policy ensures that our activities are nondiscriminatory and free from conflicts of interest.",
              },
              {
                icon: Scale,
                title: "Code of Ethics",
                text: "Each member of our team is a signatory to the NBM International Ltd. Code of Ethics. This code governs our professional conduct and reinforces our commitment to maintaining the highest ethical standards.",
              },
              {
                icon: Eye,
                title: "Confidential Reporting",
                text: "We provide a confidential reporting tool for illegal, unethical, or improper conduct. Our secure website reporting protects anonymity, and we have a defined internal review process for every allegation.",
              },
            ].map((v) => (
              <div key={v.title} className="bg-cream rounded-2xl p-8 shadow-soft hover-lift border border-border/60">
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

      <section className="py-20 md:py-28 bg-sand/40">
        <div className="container-edge grid gap-12 lg:grid-cols-2 items-center">
          <div className="prose prose-lg text-foreground/80 max-w-none">
            <p className="text-xs uppercase tracking-[0.3em] text-clay">Governance and Controls</p>
            <h2 className="mt-4 font-display text-3xl md:text-4xl text-forest-deep">
              How We Protect Quality and Integrity
            </h2>
            <p>
              Our commitment to impartiality is backed by a robust governance framework that includes:
            </p>
            <ul>
              <li>A comprehensive independence policy to avoid conflicts of interest.</li>
              <li>Regular training for all team members on our Code of Ethics.</li>
              <li>A confidential reporting system (EthicsPoints) for raising concerns about misconduct.</li>
              <li>A secure, anonymous web portal for reporting.</li>
              <li>A clearly defined internal review process to ensure all allegations are handled consistently and fairly.</li>
            </ul>
            <p>
              These measures ensure that our services are delivered with the highest level of integrity, providing our clients with the assurance they need to build trust with their stakeholders.
            </p>
          </div>
          <div className="grid gap-3">
            {policyAreas.map((area) => (
              <div key={area} className="rounded-xl border border-border/60 bg-cream px-5 py-4 text-sm font-medium text-forest-deep shadow-soft">
                {area}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10 md:py-16">
        <div className="container-edge">
          <div className="rounded-3xl bg-gradient-forest text-cream p-10 md:p-14 relative overflow-hidden">
            <div className="absolute inset-0 bg-noise opacity-25" />
            <div className="relative flex flex-col items-center text-center">
              <h2 className="font-display text-3xl md:text-4xl">Have a Question or Concern?</h2>
              <p className="mt-4 max-w-xl text-lg text-cream/80">
                Your feedback is vital. If you have questions about our policies or wish to report a concern, please get in touch.
              </p>
              <Button asChild className="mt-8 rounded-full bg-cream text-forest-deep hover:bg-leaf h-12 px-7 w-fit">
                <Link to="/contact">Contact Us <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
