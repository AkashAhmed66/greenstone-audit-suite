import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, ExternalLink, Globe2, Leaf, Newspaper, Target } from "lucide-react";
import heroImg from "@/assets/hero-forest.jpg";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/button";
import {
  api,
  type SustainabilityNewsItem,
  type SustainabilityPayload,
  type SustainabilityReportItem,
  type SustainabilityReportCategory,
} from "@/lib/api";

type SustainabilityPageData = {
  content: SustainabilityPayload;
  reportCategories: SustainabilityReportCategory[];
  news: SustainabilityNewsItem[];
};

export const Route = createFileRoute("/sustainability")({
  loader: async (): Promise<SustainabilityPageData> => {
    const [content, reportCategories, news] = await Promise.all([
      api.getSustainability(),
      api.getSustainabilityReportCategories(),
      api.getSustainabilityNews(),
    ]);

    return {
      content,
      reportCategories,
      news,
    };
  },
  head: () => ({
    meta: [
      { title: "Sustainability — Our Commitments & Impact | NBM International" },
      {
        name: "description",
        content:
          "Our sustainability commitments, frameworks, SDG alignment and annual impact reporting at NBM International.",
      },
      { property: "og:title", content: "Sustainability at NBM International" },
      {
        property: "og:description",
        content: "Net-Zero by 2045, SBTi-aligned, GRI-reported. See our impact and download the latest reports.",
      },
    ],
  }),
  errorComponent: ({ error }) => (
    <div className="container-edge pt-40 pb-24">
      <h1 className="font-display text-3xl text-forest-deep">Could not load page</h1>
      <p className="mt-3 text-foreground/70">{error.message}</p>
    </div>
  ),
  component: SustainabilityPage,
});

function SustainabilityPage() {
  const data = Route.useLoaderData();
  const content = data.content;

  return (
    <>
      <section className="pt-40 pb-20 md:pt-48 md:pb-28 bg-gradient-forest text-cream relative overflow-hidden">
        <img src={heroImg} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-deep/45 via-forest-deep/35 to-forest-deep/85" />
        <div className="absolute inset-0 bg-noise opacity-30" />
        <div className="container-edge relative max-w-5xl">
          <p className="text-xs uppercase tracking-[0.3em] text-leaf">Sustainability</p>
          <h1 className="mt-5 font-display text-5xl md:text-7xl leading-[1.02] text-balance">
            <span className="text-leaf">Sustainability</span> {content.intro.headline}
          </h1>
          <p className="mt-7 max-w-2xl text-lg text-cream/80 leading-relaxed text-pretty">
            {content.intro.body}
          </p>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-sand/40">
        <div className="container-edge">
          <SectionHeading
            eyebrow="Reports & disclosures"
            title={<>Sustainability <em className="font-display italic text-clay">Reports</em> by Category.</>}
            description="Reports are grouped from the API by category so users can browse by focus area quickly."
          />
          <div className="mt-12 space-y-10">
            {data.reportCategories.length ? (
              data.reportCategories.map((category : any) => (
                <ReportMarquee key={category.title} category={category} />
              ))
            ) : (
              <div className="rounded-2xl border border-border/60 bg-card p-8 text-center text-foreground/70">
                No reports are available right now.
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-edge">
          <SectionHeading
            eyebrow="News & updates"
            title={<>Latest <em className="font-display italic text-clay">News</em> and Events.</>}
            description="News feed is loaded directly from the API and presented in the same visual system as the rest of the page."
          />
          <div className="mt-12">
            {data.news.length ? (
              <NewsMarquee items={data.news} />
            ) : (
              <div className="rounded-2xl border border-border/60 bg-card p-8 text-center text-foreground/70">
                No news items are available right now.
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-edge">
          <div className="rounded-3xl bg-gradient-forest text-cream p-10 md:p-14 relative overflow-hidden">
            <div className="absolute inset-0 bg-noise opacity-25" />
            <div className="relative grid gap-8 md:grid-cols-2 items-center">
              <h3 className="font-display text-3xl md:text-4xl leading-tight">
                Partner with us on your sustainability journey.
              </h3>
              <div className="md:justify-self-end">
                <Button asChild size="lg" className="rounded-full bg-cream text-forest-deep hover:bg-leaf h-12 px-7">
                  <Link to="/contact">Start the conversation <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function ReportMarquee({
  category,
}: {
  category: SustainabilityReportCategory;
}) {
  const items = [...category.reports, ...category.reports];

  return (
    <div className="rounded-3xl border border-border/60 bg-card p-5 md:p-6 shadow-soft overflow-hidden">
      <div className="flex items-center gap-3 px-1">
        <Leaf className="h-5 w-5 text-forest" />
        <h3 className="font-display text-2xl text-forest-deep">{category.title}</h3>
      </div>

      <div className="relative mt-6 overflow-hidden rounded-2xl">
        <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-card to-transparent z-10" />
        <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-card to-transparent z-10" />
        <div className="flex w-max gap-5 marquee">
          {items.map((report, index) => (
            <ReportCard key={`${category.title}-${report.title}-${index}`} report={report} />
          ))}
        </div>
      </div>
    </div>
  );
}

function ReportCard({ report }: { report: SustainabilityReportItem }) {
  return (
    <article className="w-[280px] sm:w-[320px] shrink-0 rounded-2xl bg-cream border border-border/60 p-5 flex flex-col hover-lift">
      {report.thumb ? (
        <a
          href={report.link}
          target="_blank"
          rel="noreferrer"
          className="block aspect-[4/3] rounded-xl overflow-hidden border border-border/60 bg-sand/30"
        >
          <img
            src={report.thumb}
            alt={report.title}
            loading="lazy"
            className="h-full w-full object-contain p-2"
          />
        </a>
      ) : (
        <div className="aspect-[4/3] w-full rounded-xl border border-dashed border-border/80 bg-sand/50 flex items-center justify-center text-foreground/50 text-sm">
          Report preview unavailable
        </div>
      )}

      <h4 className="mt-4 font-display text-lg text-forest-deep leading-tight">{report.title}</h4>
      <a
        href={report.link}
        target="_blank"
        rel="noreferrer"
        className="mt-4 inline-flex items-center gap-2 text-sm text-forest-deep underline underline-offset-4"
      >
        Read report <ExternalLink className="h-4 w-4" />
      </a>
    </article>
  );
}

function NewsMarquee({ items }: { items: SustainabilityNewsItem[] }) {
  const track = [...items, ...items];

  return (
    <div className="rounded-3xl border border-border/60 bg-card p-5 md:p-6 shadow-soft overflow-hidden">
      <div className="flex items-center gap-3 px-1">
        <Newspaper className="h-5 w-5 text-forest" />
        <h3 className="font-display text-2xl text-forest-deep">News & Events</h3>
      </div>

      <div className="relative mt-6 overflow-hidden rounded-2xl">
        <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-card to-transparent z-10" />
        <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-card to-transparent z-10" />
        <div className="flex w-max gap-5 marquee">
          {track.map((newsItem, index) => (
            <NewsCard key={`${newsItem.link}-${newsItem.title}-${index}`} newsItem={newsItem} />
          ))}
        </div>
      </div>
    </div>
  );
}

function NewsCard({ newsItem }: { newsItem: SustainabilityNewsItem }) {
  return (
    <article className="w-[280px] sm:w-[320px] shrink-0 rounded-2xl bg-cream border border-border/60 p-5 flex flex-col hover-lift">
      {newsItem.thumb ? (
        <a
          href={newsItem.link}
          target="_blank"
          rel="noreferrer"
          className="block aspect-[4/3] rounded-xl overflow-hidden border border-border/60 bg-sand/30"
        >
          <img
            src={newsItem.thumb}
            alt={newsItem.title}
            loading="lazy"
            className="h-full w-full object-contain p-2"
          />
        </a>
      ) : (
        <div className="aspect-[4/3] w-full rounded-xl border border-dashed border-border/80 bg-sand/50 flex items-center justify-center text-foreground/50 text-sm">
          News preview unavailable
        </div>
      )}

      <div className="mt-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-forest-deep text-cream">
        <Newspaper className="h-4 w-4" />
      </div>
      <h3 className="mt-3 font-display text-xl text-forest-deep leading-tight">{newsItem.title}</h3>
      <a
        href={newsItem.link}
        target="_blank"
        rel="noreferrer"
        className="mt-4 inline-flex items-center gap-2 text-sm text-forest-deep underline underline-offset-4"
      >
        Read news <ExternalLink className="h-4 w-4" />
      </a>
    </article>
  );
}
