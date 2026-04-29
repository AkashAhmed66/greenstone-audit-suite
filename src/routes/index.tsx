import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ShieldCheck,
  Leaf,
  GraduationCap,
  FileBarChart,
  Globe2,
  Users,
  Building2,
  CheckCircle2,
} from "lucide-react";
import heroImg from "@/assets/hero-forest.jpg";
import aboutImg from "@/assets/about-sapling.jpg";
import giz from "@/assets/client_image/1 giz.png";
import swisscontact from "@/assets/client_image/2 swisscontact.jpeg";
import bgmea from "@/assets/client_image/3 bgmea.png";
import hameem from "@/assets/client_image/4 hameem.png";
import akh from "@/assets/client_image/akh.jpg";
import ambaror from "@/assets/client_image/ambaror.jpeg";
import azimgroup from "@/assets/client_image/azim group.png";
import bengal from "@/assets/client_image/bengal.jpg";
import beximco from "@/assets/client_image/beximco.jpg";
import bluelogo from "@/assets/client_image/blue logo.jpg";
import cckl from "@/assets/client_image/CCKL.jpg";
import crony from "@/assets/client_image/crony.png";
import hamko from "@/assets/client_image/hamko.png";
import images1 from "@/assets/client_image/images (1).jpg";
import images1png from "@/assets/client_image/images (1).png";
import images2 from "@/assets/client_image/images (2).jpg";
import images2png from "@/assets/client_image/images (2).png";
import images3 from "@/assets/client_image/images (3).jpg";
import images3png from "@/assets/client_image/images (3).png";
import images4 from "@/assets/client_image/images (4).jpg";
import images4png from "@/assets/client_image/images (4).png";
import images5 from "@/assets/client_image/images (5).jpg";
import images5png from "@/assets/client_image/images (5).png";
import images6 from "@/assets/client_image/images (6).png";
import images7 from "@/assets/client_image/images (7).png";
import images8 from "@/assets/client_image/images (8).png";
import images9 from "@/assets/client_image/images (9).png";
import images10 from "@/assets/client_image/images (10).png";
import images11 from "@/assets/client_image/images (11).png";
import images12 from "@/assets/client_image/images (12).png";
import images13 from "@/assets/client_image/images (13).png";
import images14 from "@/assets/client_image/images (14).png";
import images15 from "@/assets/client_image/images (15).png";
import nassa from "@/assets/client_image/nassa.png";
import newage from "@/assets/client_image/newage.png";
import noman from "@/assets/client_image/noman.jpg";
import novi from "@/assets/client_image/novi.png";
import nz from "@/assets/client_image/nz.jpg";
import papell from "@/assets/client_image/papell.jpg";
import rrp from "@/assets/client_image/rrp.png";
import shanta from "@/assets/client_image/shanta.jpg";
import shownivers from "@/assets/client_image/shownivers.jpg";
import silver from "@/assets/client_image/silver.png";
import smart from "@/assets/client_image/smart.png";
import sparrow from "@/assets/client_image/sparrow.png";
import square from "@/assets/client_image/square.png";
import wellgroup from "@/assets/client_image/well_group_of_industries_logo.jpg";
import standard from "@/assets/client_image/5 stadard.jpg";
import img1631314 from "@/assets/client_image/1631314065782.jpg";
import img1631373 from "@/assets/client_image/1631373460402.jpg";
import imagesDefaultJpg from "@/assets/client_image/images.jpg";
import imagesDefaultPng from "@/assets/client_image/images.png";
import maxresdefault from "@/assets/client_image/maxresdefault.jpg";
import akij from "@/assets/client_image/akij.jpg";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/site/SectionHeading";
import { api } from "@/lib/api";
import { getServiceVisual } from "@/lib/service-media";

export const Route = createFileRoute("/")({
  loader: () => api.getServiceCategories(),
  head: () => ({
    meta: [
      { title: "NBM International — ESG Audit, Certification & Sustainability" },
      {
        name: "description",
        content:
          "Independent ESG assurance across South & Southeast Asia — audit, certification, sustainability reporting and training that drive positive impact.",
      },
      { property: "og:title", content: "NBM International — ESG Assurance Partner" },
      {
        property: "og:description",
        content:
          "Audit, verification, certification and sustainability services trusted by global brands and retailers.",
      },
    ],
  }),
  component: HomePage,
});

const stats = [
  { value: "9+", label: "Years of practice" },
  { value: "7", label: "Countries served" },
  { value: "400+", label: "Factories trained" },
  { value: "18k+", label: "Workers trained" },
];

const whyChoose = [
  { icon: ShieldCheck, title: "Competent Audit Team", text: "Certified auditors with deep cross-standard expertise." },
  { icon: Users, title: "Senior Consultants", text: "Hands-on guidance from seasoned management practitioners." },
  { icon: GraduationCap, title: "Skilled Trainers", text: "18,000+ workers trained across 400+ facilities." },
  { icon: Building2, title: "Legal Advisors", text: "Labour, company, environmental and tax law support." },
  { icon: Globe2, title: "24/7 Support", text: "Always-on technical help for stakeholders, anywhere." },
  { icon: Leaf, title: "Independent & Impartial", text: "Transparent, conflict-free assurance you can trust." },
];

const clients = [
  giz, swisscontact, bgmea, hameem, akh, ambaror, azimgroup, bengal, beximco, bluelogo,
  cckl, crony, hamko, images1, images1png, images2, images2png, images3, images3png,
  images4, images4png, images5, images5png, images6, images7, images8, images9, images10,
  images11, images12, images13, images14, images15, nassa, newage, noman, novi, nz,
  papell, rrp, shanta, shownivers, silver, smart, sparrow, square, wellgroup, standard,
  img1631314, img1631373, imagesDefaultJpg, imagesDefaultPng, maxresdefault, akij,
];

const serviceIcons = [ShieldCheck, FileBarChart, Leaf, GraduationCap, Globe2, Users, Building2];

function HomePage() {
  const services = Route.useLoaderData();

  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[100svh] flex items-end overflow-hidden">
        <img
          src={heroImg}
          alt="Aerial view of forest meeting farmland at dawn"
          className="absolute inset-0 h-full w-full object-cover"
          width={1920}
          height={1280}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-deep/40 via-forest-deep/30 to-forest-deep/85" />
        <div className="absolute inset-0 bg-noise opacity-30" />

        <div className="container-edge relative pb-20 pt-40 md:pb-28">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
            className="max-w-4xl"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-cream/30 bg-cream/5 backdrop-blur px-4 py-1.5 text-xs uppercase tracking-[0.22em] text-cream/90">
              <span className="h-1.5 w-1.5 rounded-full bg-leaf animate-pulse" />
              ESG Assurance Partner — Since 2016
            </span>
            <h1 className="mt-6 font-display text-cream text-5xl md:text-7xl lg:text-[5.5rem] leading-[1.02] text-balance">
              Sustainability is the
              <span className="italic text-leaf"> future </span>
              we audit into being.
            </h1>
            <p className="mt-7 max-w-2xl text-lg md:text-xl text-cream/80 leading-relaxed text-pretty">
              NBM International is an independent audit, inspection and certification company in
              the ESG domain — helping brands and supply chains turn responsibility into measurable
              progress.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button asChild size="lg" className="rounded-full bg-cream text-forest-deep hover:bg-leaf hover:text-forest-deep h-12 px-7 text-base">
                <Link to="/contact">
                  Request a quote <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full border-cream/40 bg-transparent text-cream hover:bg-cream/10 hover:text-cream h-12 px-7 text-base">
                <Link to="/services">Explore services</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* MARQUEE / TRUST */}
      <section className="bg-forest-deep text-cream/70 border-y border-cream/10 overflow-hidden">
        <div className="flex whitespace-nowrap py-5 marquee">
          {Array.from({ length: 2 }).map((_, k) => (
            <div key={k} className="flex shrink-0 items-center gap-12 px-6 text-xs uppercase tracking-[0.3em]">
              {["GRI Standards", "ISO 9001", "SMETA", "BSCI", "ISO 14001", "SLCP", "ISO 45001", "C-TPAT", "SASB", "ISO 27001"].map((t) => (
                <span key={t} className="flex items-center gap-12">
                  {t}
                  <span className="h-1 w-1 rounded-full bg-leaf" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* INTRO / ABOUT */}
      <section className="py-24 md:py-32">
        <div className="container-edge grid gap-14 lg:grid-cols-12 items-center">
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8 }}
              className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-elegant"
            >
              <img
                src={aboutImg}
                alt="Hands holding a young sapling"
                className="h-full w-full object-cover"
                loading="lazy"
                width={1280}
                height={1280}
              />
            </motion.div>
            <div className="absolute -bottom-6 -right-4 md:right-10 bg-cream rounded-2xl shadow-elegant p-6 max-w-[240px]">
              <p className="font-display text-4xl text-forest-deep">11+</p>
              <p className="mt-1 text-sm text-foreground/70">Corporate clients trust NBM as a due-diligence partner.</p>
            </div>
          </div>
          <div className="lg:col-span-7 lg:pl-10">
            <SectionHeading
              eyebrow="Welcome to NBM International"
              title={<>Moving together to <em className="not-italic font-display italic text-clay">shape the world</em>.</>}
              description="Founded in 2016 and incorporated in 2023, NBM International is headquartered in Dhaka, Bangladesh. Our team of 20+ industry experts supports clients across more than seven countries — building transparent, reliable, ESG-competitive supply chains."
            />
            <div className="mt-8 grid grid-cols-2 gap-6">
              {stats.map((s) => (
                <div key={s.label} className="border-l-2 border-clay pl-4">
                  <p className="font-display text-4xl text-forest-deep">{s.value}</p>
                  <p className="mt-1 text-sm text-foreground/65">{s.label}</p>
                </div>
              ))}
            </div>
            <Button asChild variant="link" className="mt-8 px-0 text-forest-deep hover:text-clay text-base">
              <Link to="/about">
                Read our full story <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-24 md:py-32 bg-sand/40">
        <div className="container-edge">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">
            <SectionHeading
              eyebrow="What we do"
              title={<>One-stop services that <em className="font-display italic text-clay">drive impact</em>.</>}
            />
            <Button asChild variant="outline" className="rounded-full border-forest-deep/30 self-start md:self-end">
              <Link to="/services">All services <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {services.map((s : any, i : number) => {
              const Icon = serviceIcons[i % serviceIcons.length];
              const visual = getServiceVisual(s.slug);
              const cardImage = s.items[0]?.image || visual.image;
              return (
                <motion.div
                  key={s.slug}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ delay: i * 0.08, duration: 0.6 }}
                  className="group relative overflow-hidden rounded-2xl bg-card hover-lift"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-sand/30">
                    <img
                      src={cardImage}
                      alt={s.items[0]?.name || s.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/75 via-forest-deep/20 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-7">
                      <div className="max-w-sm">
                        <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-forest-deep text-cream shadow-elegant">
                          <Icon className="h-6 w-6" />
                        </div>
                        <p className="mt-4 text-xs uppercase tracking-[0.22em] text-cream/80">
                          {s.items.length} sub service{ s.items.length === 1 ? "" : "s" }
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="p-7">
                    <div className="flex items-center gap-3 text-clay">
                      <Icon className="h-5 w-5" />
                      <span className="text-xs uppercase tracking-[0.2em]">Service Category 0{i + 1}</span>
                    </div>
                    <h3 className="mt-3 font-display text-2xl md:text-3xl text-forest-deep">{s.title}</h3>
                    <p className="mt-3 text-foreground/70 leading-relaxed text-pretty">{s.tagline || s.description}</p>
                    <Link
                      to="/services/$slug"
                      params={{ slug: s.slug }}
                      className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-forest-deep group-hover:text-clay transition-colors"
                    >
                      Learn more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                    {s.items.length > 0 && (
                      <div className="mt-5 flex flex-wrap gap-2">
                        {s.items.slice(0, 3).map((item : any) => (
                          <Link
                            key={item.slug}
                            to={`/services/${s.slug}/${item.slug}`}
                            search={{ serviceId: item.id, categoryId: s.id }}
                            className="rounded-full border border-border/60 bg-cream px-3 py-1 text-xs text-foreground/70 hover:border-clay hover:text-clay transition-colors"
                          >
                            {item.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section className="py-24 md:py-32">
        <div className="container-edge">
          <SectionHeading
            eyebrow="Why choose NBM"
            title={<>Independent. Experienced. <em className="font-display italic text-clay">Always available.</em></>}
            align="center"
          />
          <div className="mt-16 grid gap-px bg-border rounded-2xl overflow-hidden md:grid-cols-2 lg:grid-cols-3">
            {whyChoose.map((w) => (
              <div key={w.title} className="bg-cream p-8 hover:bg-sand/50 transition-colors">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-forest-deep/5 text-forest-deep">
                  <w.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-xl text-forest-deep">{w.title}</h3>
                <p className="mt-2 text-sm text-foreground/65 leading-relaxed">{w.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OUR VALUABLE CLIENTS */}
      <section className="py-24 md:py-32 bg-sand/40">
        <div className="container-edge">
          <SectionHeading
            eyebrow="Our Partners"
            title={<>Trusted by leading <em className="font-display italic text-clay">organizations globally</em>.</>}
            description="NBM International partners with industry leaders across sectors to drive ESG compliance and sustainability excellence."
            align="center"
          />
          <div className="mt-16">
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6">
              {clients.map((client, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ delay: (index % 6) * 0.05, duration: 0.5 }}
                  className="group relative bg-cream rounded-2xl border border-border/60 shadow-soft hover:shadow-elegant hover:border-clay/30 transition-all duration-300 overflow-hidden p-4 md:p-6 h-32 md:h-40 flex items-center justify-center"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-forest-deep/0 to-forest-deep/5 group-hover:from-forest-deep/5 group-hover:to-forest-deep/10 transition-all duration-300" />
                  <img
                    src={client}
                    alt={`Client logo ${index + 1}`}
                    className="relative h-full w-full object-contain group-hover:scale-105 transition-transform duration-300 filter group-hover:drop-shadow-lg"
                    loading="lazy"
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* QUOTE */}
      <section className="py-24 md:py-32 bg-forest-deep text-cream relative overflow-hidden">
        <div className="absolute inset-0 bg-noise opacity-30" />
        <div className="container-edge relative">
          <div className="max-w-4xl mx-auto text-center">
            <Leaf className="mx-auto h-10 w-10 text-leaf" />
            <p className="mt-8 font-display text-3xl md:text-5xl leading-[1.15] text-balance">
              “Sustainability is the ability to meet the needs of the present
              <span className="italic text-leaf"> without compromising </span>
              the ability of future generations to meet their own.”
            </p>
            <p className="mt-8 text-sm uppercase tracking-[0.3em] text-cream/60">— NBM International Ltd.</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 md:py-32">
        <div className="container-edge">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-forest text-cream p-10 md:p-16 shadow-elegant">
            <div className="absolute inset-0 bg-noise opacity-25" />
            <div className="relative grid gap-10 md:grid-cols-2 items-center">
              <div>
                <h2 className="font-display text-4xl md:text-5xl leading-tight text-balance">
                  Ready to make compliance your competitive edge?
                </h2>
                <p className="mt-5 text-cream/75 text-lg leading-relaxed">
                  Talk to our team about audits, certification or a tailored sustainability roadmap.
                </p>
              </div>
              <div className="md:justify-self-end space-y-3">
                {[
                  "Free initial consultation",
                  "Quote within 24 hours",
                  "Dedicated account manager",
                ].map((t) => (
                  <div key={t} className="flex items-center gap-3 text-cream/90">
                    <CheckCircle2 className="h-5 w-5 text-leaf" />
                    <span>{t}</span>
                  </div>
                ))}
                <Button asChild size="lg" className="mt-6 rounded-full bg-cream text-forest-deep hover:bg-leaf h-12 px-7">
                  <Link to="/contact">
                    Get in touch <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
