import { createFileRoute, Link } from "@tanstack/react-router";
import heroImg from "@/assets/hero-forest.jpg";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/button";

const sections = [
  {
    title: "1. Scope of the Policy",
    body: [
      "This Privacy Policy applies to personal data collected by the Firm in the course of providing audit services, consulting services and IT application services.",
      "This policy governs data collected through our website, digital platforms, client interactions and service delivery processes.",
    ],
    list: [
      "Audit Services: Compliance audits, financial audits and internal audit support.",
      "Consulting Services: Business strategy, risk management and advisory services.",
      "IT Application Services: IT system development, deployment and ongoing support.",
    ],
  },
  {
    title: "2. Information We Collect",
    body: ["We may collect and process the following categories of personal data:"],
    list: [
      "Personal Identifiable Information (PII): Name, contact information, job title and company details.",
      "Audit-related Information: Financial records, business documents and compliance data.",
      "IT System Data: System logs, application data and usage statistics.",
      "Device and Technical Information: IP addresses, browser types, operating systems and cookies.",
    ],
  },
  {
    title: "3. How We Use Your Information",
    body: ["We collect personal information for legitimate business purposes, including:"],
    list: [
      "Service Delivery: To provide audit, consulting and IT services as requested.",
      "Audit and Compliance: To perform financial, operational or regulatory audits.",
      "Consulting and IT Support: To analyze business performance and support IT applications.",
      "Communication: To manage ongoing relationships and provide relevant updates.",
      "System Development and Monitoring: To improve IT application performance and security.",
    ],
  },
  {
    title: "4. Data Sharing and Disclosure",
    body: ["We will not share or disclose personal information without consent, except in the following cases:"],
    list: [
      "Service Providers: Third-party IT infrastructure providers, cloud hosting services and external consultants.",
      "Legal Requirements: When required by law or regulatory investigation.",
      "Audit Reporting: When necessary under professional auditing standards or regulatory bodies.",
    ],
  },
  {
    title: "5. Data Security",
    body: ["Our security measures include encryption, restricted access control and regular security audits."],
    list: [
      "Encryption: Personal data is encrypted during transmission and while stored.",
      "Access Control: Access is restricted to authorized personnel only.",
      "Security Audits: Regular security audits and assessments are conducted.",
    ],
  },
  {
    title: "6. Data Retention",
    body: [
      "We retain personal data as long as necessary to fulfill the purposes outlined in this Privacy Policy, or as required by law.",
      "Audit records and related documentation may be stored in accordance with industry regulations and professional standards.",
    ],
  },
  {
    title: "7. Your Rights",
    body: ["You have the following rights regarding your personal data:"],
    list: [
      "Access: Request access to the personal information we hold about you.",
      "Correction: Request that we correct inaccurate or incomplete data.",
      "Deletion: Request deletion of personal data, subject to retention requirements.",
      "Data Portability: Request transfer of your data to another service provider where applicable.",
      "Withdraw Consent: Withdraw consent for specific uses of your data at any time.",
    ],
  },
  {
    title: "8. Cookies and Tracking Technologies",
    body: [
      "We use cookies and similar tracking technologies on our website to enhance user experience and gather analytical data.",
    ],
  },
  {
    title: "9. International Data Transfers",
    body: [
      "If we transfer your personal data outside your jurisdiction, we ensure the data is adequately protected in accordance with applicable data protection laws.",
    ],
  },
  {
    title: "10. Confidentiality in Audit Services",
    body: [
      "We adhere to strict confidentiality obligations and ensure client information is not shared outside the scope of the audit without consent, except where required by law or professional standards.",
    ],
  },
  {
    title: "11. Changes to the Privacy Policy",
    body: [
      "We reserve the right to update this Privacy Policy as necessary to reflect changes in our practices or to comply with legal and regulatory obligations.",
    ],
  },
  {
    title: "12. Contact Information",
    body: ["For any inquiries or concerns regarding this Privacy Policy or our data practices, please contact us at NBM INTERNATIONAL LTD."],
  },
];

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — NBM International" },
      { name: "description", content: "NBM International privacy policy covering data collection, use, security and retention." },
    ],
  }),
  component: PrivacyPolicyPage,
});

function PrivacyPolicyPage() {
  return (
    <>
      <section className="relative pt-40 pb-16 md:pt-48 md:pb-24 overflow-hidden">
        <img src={heroImg} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-deep/45 via-forest-deep/35 to-forest-deep/85" />
        <div className="absolute inset-0 bg-noise opacity-30" />
        <div className="container-edge relative max-w-5xl">
          <p className="text-xs uppercase tracking-[0.3em] text-leaf">Legal</p>
          <h1 className="mt-5 font-display text-5xl md:text-7xl text-cream leading-[1.02] text-balance">Privacy Policy</h1>
          <p className="mt-7 max-w-2xl text-lg text-cream/80 leading-relaxed text-pretty">
            How NBM International collects, uses, stores and protects personal information across our audit,
            consulting and IT application services.
          </p>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-edge max-w-5xl">
          <div className="rounded-3xl bg-card border border-border/60 p-6 md:p-10 shadow-soft">
            <SectionHeading eyebrow="Policy" title="Privacy Policy" />
            <div className="mt-10 space-y-8 text-foreground/75 leading-relaxed">
              <p>
                At NBM INTERNATIONAL LTD (“the Firm”), we recognize the importance of protecting personal and
                sensitive information. This Privacy Policy outlines how we collect, use, store and protect data in
                relation to our services.
              </p>

              {sections.map((section) => (
                <article key={section.title} className="rounded-2xl border border-border/60 bg-cream p-5 md:p-6">
                  <h2 className="font-display text-2xl text-forest-deep">{section.title}</h2>
                  <div className="mt-4 space-y-4">
                    {section.body.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                    {section.list ? (
                      <ul className="list-disc pl-5 space-y-2">
                        {section.list.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </article>
              ))}

              <div className="rounded-2xl bg-sand/40 p-6">
                <p>
                  Email: <a href="mailto:info@nbm-intl.com" className="text-forest-deep underline underline-offset-4">info@nbm-intl.com</a>
                </p>
                <p className="mt-2">Phone: +8801716 403090</p>
              </div>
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