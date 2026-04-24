import { createFileRoute, Link } from "@tanstack/react-router";
import heroImg from "@/assets/hero-forest.jpg";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/button";

const sections = [
  {
    title: "1. Independence in Operations",
    list: [
      "We ensure that all decisions, findings and recommendations are made without bias or influence from external parties.",
      "Our auditors and consultants maintain independence from clients' business operations to avoid conflicts of interest.",
    ],
  },
  {
    title: "2. Conflict of Interest Prevention",
    list: [
      "We evaluate potential conflicts of interest before engaging in any audit or advisory project.",
      "Employees and associates must disclose personal, financial or business relationships that could compromise impartiality.",
      "We do not provide audit services to clients for whom we have provided advisory services on the same subject matter within a specific time frame.",
    ],
  },
  {
    title: "3. Objective Decision-Making",
    list: [
      "All assessments, findings and recommendations are based solely on factual evidence and aligned with applicable legal, regulatory and industry standards.",
      "We maintain a transparent methodology to ensure credibility and reliability in our results.",
    ],
  },
  {
    title: "4. Confidentiality and Professional Ethics",
    list: [
      "We ensure the confidentiality of client information to build trust and prevent misuse of privileged data.",
      "Our team adheres to a strict code of ethics, avoiding favoritism, prejudice or undue influence in professional interactions.",
    ],
  },
  {
    title: "5. Continual Monitoring of Impartiality",
    list: [
      "An impartiality committee or designated officer periodically reviews our practices to ensure ongoing compliance.",
      "Feedback from clients and stakeholders is encouraged to identify and address concerns related to impartiality.",
    ],
  },
  {
    title: "6. Employee Training and Awareness",
    list: [
      "All team members are trained regularly on impartiality standards, professional ethics and conflict-of-interest management.",
    ],
  },
];

export const Route = createFileRoute("/statement-of-impartiality")({
  head: () => ({
    meta: [
      { title: "Statement of Impartiality — NBM International" },
      { name: "description", content: "NBM International impartiality statement covering independence, ethics and conflict management." },
    ],
  }),
  component: StatementOfImpartialityPage,
});

function StatementOfImpartialityPage() {
  return (
    <>
      <section className="relative pt-40 pb-16 md:pt-48 md:pb-24 overflow-hidden">
        <img src={heroImg} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-deep/45 via-forest-deep/35 to-forest-deep/85" />
        <div className="absolute inset-0 bg-noise opacity-30" />
        <div className="container-edge relative max-w-5xl">
          <p className="text-xs uppercase tracking-[0.3em] text-leaf">Legal</p>
          <h1 className="mt-5 font-display text-5xl md:text-7xl text-cream leading-[1.02] text-balance">Statement of Impartiality</h1>
          <p className="mt-7 max-w-2xl text-lg text-cream/80 leading-relaxed text-pretty">
            NBM International Ltd. is committed to upholding impartiality, integrity and objectivity in all compliance audit and advisory services.
          </p>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-edge max-w-5xl">
          <div className="rounded-3xl bg-card border border-border/60 p-6 md:p-10 shadow-soft">
            <SectionHeading eyebrow="Policy" title="Statement of Impartiality" />
            <div className="mt-10 space-y-6 text-foreground/75 leading-relaxed">
              <p>
                <strong>NBM International Ltd.</strong> is committed to upholding impartiality, integrity and objectivity in all its compliance audit and advisory services.
              </p>

              {sections.map((section) => (
                <article key={section.title} className="rounded-2xl border border-border/60 bg-cream p-5 md:p-6">
                  <h2 className="font-display text-2xl text-forest-deep">{section.title}</h2>
                  <ul className="mt-4 list-disc pl-5 space-y-2">
                    {section.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              ))}

              <p>
                By adhering to this policy, <strong>NBM International Ltd.</strong> strives to maintain the highest standards of integrity and professionalism, ensuring trust and confidence in our services.
              </p>
            </div>
            <div className="mt-10">
              <Button asChild className="rounded-full bg-forest-deep text-cream hover:bg-forest h-12 px-7">
                <Link to="/contact">Contact us</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}