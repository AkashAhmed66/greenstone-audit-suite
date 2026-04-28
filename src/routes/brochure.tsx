import { createFileRoute, Link } from "@tanstack/react-router";
import heroImg from "@/assets/hero-forest.jpg";
import brochurePdf from "@/assets/brochure.pdf";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Download, FileText, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/brochure")({
  head: () => ({
    meta: [
      { title: "Brochure — NBM International" },
      { name: "description", content: "Download NBM International brochure to learn more about our services." },
    ],
  }),
  component: BrochurePage,
});

function BrochurePage() {
  return (
    <>
      <section className="relative pt-40 pb-16 md:pt-48 md:pb-24 overflow-hidden">
        <img src={heroImg} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-deep/45 via-forest-deep/35 to-forest-deep/85" />
        <div className="absolute inset-0 bg-noise opacity-30" />
        <div className="container-edge relative max-w-5xl">
          <p className="text-xs uppercase tracking-[0.3em] text-leaf">Resources</p>
          <h1 className="mt-5 font-display text-5xl md:text-7xl text-cream leading-[1.02] text-balance">
            Our Brochure
          </h1>
          <p className="mt-7 max-w-2xl text-lg text-cream/80 leading-relaxed text-pretty">
            Discover our comprehensive range of audit, certification, advisory and IT services designed to help your business thrive in today's competitive landscape.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-edge">
          <div className="rounded-3xl overflow-hidden border border-border/60 shadow-elegant bg-muted">
            <embed
              src={brochurePdf}
              className="w-full h-[600px] md:h-[800px]"
              title="NBM International Brochure"
              frameBorder="0"
            />
          </div>

          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href={brochurePdf}
              download="NBM-International-Brochure.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button className="gap-2 rounded-full bg-forest-deep hover:bg-forest text-cream px-6 h-11">
                <Download className="h-4 w-4" />
                Download Brochure
              </Button>
            </a>
          </div>
        </div>
      </section>

      <section className="py-10 md:py-16 bg-sand/40">
        <div className="container-edge">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: FileText,
                title: "Comprehensive Services",
                text: "Explore our full range of audit, certification, advisory, sustainability and IT services.",
              },
              {
                icon: FileText,
                title: "Industry Expertise",
                text: "Learn about our 30+ industry experts serving 7+ countries across South and Southeast Asia.",
              },
              {
                icon: FileText,
                title: "Quality Commitment",
                text: "Discover our commitment to integrity, excellence and sustainable business practices.",
              },
            ].map((item) => (
              <div key={item.title} className="bg-cream rounded-2xl p-6 shadow-soft hover-lift border border-border/60">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-forest-deep/10 text-forest-deep">
                  <item.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg text-forest-deep">{item.title}</h3>
                <p className="mt-2 text-sm text-foreground/70 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-edge">
          <SectionHeading eyebrow="Next Steps" title="Ready to Learn More?" align="center" />
          <div className="mt-12 grid gap-6 md:grid-cols-2 max-w-3xl mx-auto">
            <div className="rounded-3xl bg-cream shadow-elegant p-8 md:p-10 border border-border/60 flex flex-col">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-forest-deep text-cream">
                <FileText className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-display text-2xl text-forest-deep">Explore Our Services</h3>
              <p className="mt-3 text-foreground/75 text-sm leading-relaxed flex-grow">
                Visit our services page to learn more about each offering and how we can support your organization's goals.
              </p>
              <Link to="/services" className="mt-6">
                <Button className="w-full rounded-full bg-forest-deep hover:bg-forest text-cream h-11">
                  View Services <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>

            <div className="rounded-3xl bg-gradient-forest text-cream p-8 md:p-10 border border-forest-deep/20 shadow-elegant flex flex-col">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-cream/20">
                <ArrowRight className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-display text-2xl">Get in Touch</h3>
              <p className="mt-3 text-cream/80 text-sm leading-relaxed flex-grow">
                Have specific questions? Contact our team to discuss how we can help your business succeed.
              </p>
              <Link to="/contact" className="mt-6">
                <Button className="w-full rounded-full bg-cream text-forest-deep hover:bg-leaf h-11">
                  Request a Quote <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
