import { createFileRoute, Link } from "@tanstack/react-router";
import { ShieldCheck, Scale, Eye, ArrowRight } from "lucide-react";
import heroImg from "@/assets/hero-forest.jpg";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/about/quality-and-integrity")({
  head: () => ({
    meta: [
      { title: "Quality & Integrity — NBM International" },
      {
        name: "description",
        content:
          "How NBM safeguards impartiality, confidentiality and audit quality across every engagement.",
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
            Quality & <em className="not-italic italic text-leaf">Integrity</em>.
          </h1>
          <p className="mt-7 max-w-2xl text-lg text-cream/80 leading-relaxed text-pretty">
            Independence is the foundation of credible assurance. Every NBM engagement is governed by
            an impartiality framework that protects clients, stakeholders and the public interest.
          </p>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-edge">
          <SectionHeading
            eyebrow="Our principles"
            title={<>Three commitments that govern <em className="font-display italic text-clay">everything</em> we do.</>}
            align="center"
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: ShieldCheck,
                title: "Impartiality",
                text: "Auditors are rotated, conflicts are screened, and no consulting service is delivered alongside certification on the same scope.",
              },
              {
                icon: Scale,
                title: "Competence",
                text: "Every lead auditor maintains current IRCA / Exemplar Global qualification with annual technical CPD reviews.",
              },
              {
                icon: Eye,
                title: "Transparency",
                text: "Methodology, scope and findings are documented and traceable. Every certificate carries a unique verifiable ID.",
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
        <div className="container-edge grid gap-12 lg:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-clay">Our policies</p>
            <h2 className="mt-4 font-display text-3xl md:text-4xl text-forest-deep">
              Documented, audited, public.
            </h2>
            <ul className="mt-8 space-y-3">
              {[
                "Impartiality & Independence Policy",
                "Code of Ethics & Anti-Bribery",
                "Confidentiality & Data-Protection",
                "Complaints & Appeals Procedure",
                "Whistleblowing Channel",
                "Conflict-of-Interest Register",
              ].map((p) => (
                <li
                  key={p}
                  className="rounded-xl bg-cream border border-border/60 px-5 py-4 text-sm text-forest-deep"
                >
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl bg-gradient-forest text-cream p-10 relative overflow-hidden">
            <div className="absolute inset-0 bg-noise opacity-25" />
            <div className="relative">
              <h3 className="font-display text-3xl">File a complaint or appeal</h3>
              <p className="mt-4 text-cream/80 leading-relaxed">
                Stakeholders may raise concerns about audit conduct, certification decisions or the
                behaviour of NBM personnel through our independent complaints channel. All submissions
                are acknowledged within 5 working days.
              </p>
              <Button asChild className="mt-8 rounded-full bg-cream text-forest-deep hover:bg-leaf h-12 px-7">
                <Link to="/contact">Contact compliance <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
