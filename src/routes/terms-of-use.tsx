import { createFileRoute, Link } from "@tanstack/react-router";
import heroImg from "@/assets/hero-forest.jpg";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/button";

const sections = [
  [
    "Services Offered",
    "NBM INTERNATIONAL LTD (NBM) provides audit, consultancy and advisory services across various sectors. The content provided on this Site is for informational purposes only and does not constitute professional advice or an offer of service.",
  ],
  [
    "Use of the Site",
    "You agree to use the Site only for lawful purposes. You are prohibited from using the Site in any manner that could harm, disable or impair the Site or interfere with any other party's use of the Site.",
  ],
  [
    "Intellectual Property",
    "All content, trademarks, logos and other intellectual property displayed on this Site are owned by NBM or its licensors. You may not reproduce, distribute, modify or create derivative works from the content without prior written permission.",
  ],
  [
    "No Warranty",
    "The Site and its content are provided 'as is' without any warranties, express or implied, including but not limited to merchantability, fitness for a particular purpose or non-infringement.",
  ],
  [
    "Limitation of Liability",
    "To the fullest extent permitted by law, NBM shall not be liable for any direct, indirect, incidental, special or consequential damages arising out of your use of or inability to use the Site.",
  ],
  [
    "Third-Party Links",
    "The Site may contain links to third-party websites that are not under the control of NBM. These links are provided for convenience only, and NBM is not responsible for the content or practices of these third-party websites.",
  ],
  [
    "Changes to the Terms of Use",
    "NBM reserves the right to modify these Terms of Use at any time without prior notice. Any changes will be posted on this page, and your continued use of the Site constitutes acceptance of the modified Terms.",
  ],
  ["Privacy", "Your use of the Site is also governed by our Privacy Policy, which is incorporated by reference into these Terms of Use."],
  ["Governing Law", "These Terms of Use shall be governed by and construed in accordance with the laws of Bangladesh."],
];

export const Route = createFileRoute("/terms-of-use")({
  head: () => ({
    meta: [
      { title: "Terms of Use — NBM International" },
      { name: "description", content: "Terms of use for the NBM International website and online services." },
    ],
  }),
  component: TermsOfUsePage,
});

function TermsOfUsePage() {
  return (
    <>
      <section className="relative pt-40 pb-16 md:pt-48 md:pb-24 overflow-hidden">
        <img src={heroImg} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-deep/45 via-forest-deep/35 to-forest-deep/85" />
        <div className="absolute inset-0 bg-noise opacity-30" />
        <div className="container-edge relative max-w-5xl">
          <p className="text-xs uppercase tracking-[0.3em] text-leaf">Legal</p>
          <h1 className="mt-5 font-display text-5xl md:text-7xl text-cream leading-[1.02] text-balance">Terms of Use</h1>
          <p className="mt-7 max-w-2xl text-lg text-cream/80 leading-relaxed text-pretty">
            By accessing and using this website you are deemed to have accepted these terms and conditions in full.
          </p>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-edge max-w-5xl">
          <div className="rounded-3xl bg-card border border-border/60 p-6 md:p-10 shadow-soft">
            <SectionHeading eyebrow="Policy" title="Terms of Use" />
            <div className="mt-10 space-y-5 text-foreground/75 leading-relaxed">
              <p>
                By accessing and using this website you shall be deemed to have accepted these terms and conditions in
                full. If you do not accept these terms and conditions in full you must leave this website immediately.
              </p>

              {sections.map(([title, body]) => (
                <article key={title} className="rounded-2xl border border-border/60 bg-cream p-5 md:p-6">
                  <h2 className="font-display text-2xl text-forest-deep">{title}</h2>
                  <p className="mt-3">{body}</p>
                </article>
              ))}

              <div className="rounded-2xl bg-sand/40 p-6">
                <p>
                  Your use of the Site is also governed by our Privacy Policy, which is incorporated by reference into
                  these Terms of Use.
                </p>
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