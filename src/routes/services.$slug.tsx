import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Lightbulb,
  FileBarChart,
  Leaf,
  GraduationCap,
  Calculator,
  Cpu,
  ChevronRight,
  type LucideIcon,
} from "lucide-react";
import heroImg from "@/assets/hero-forest.jpg";
import { Button } from "@/components/ui/button";
import { api, type ServiceCategory, type ServiceDetail } from "@/lib/api";
import { getServiceVisual } from "@/lib/service-media";
import { z } from "zod";

const ICONS: Record<string, LucideIcon> = {
  ShieldCheck,
  Lightbulb,
  FileBarChart,
  Leaf,
  GraduationCap,
  Calculator,
  Cpu,
};

const sanitizeSearchIdentifier = (value: unknown): string | undefined => {
  if (typeof value !== "string") return undefined;

  let normalized = value.trim();
  try {
    normalized = decodeURIComponent(normalized);
  } catch {
    // Keep value when it is not URI encoded.
  }

  while (
    (normalized.startsWith('"') && normalized.endsWith('"')) ||
    (normalized.startsWith("'") && normalized.endsWith("'"))
  ) {
    normalized = normalized.slice(1, -1).trim();
  }

  return normalized || undefined;
};

type CategoryPageLoaderData = {
  cat: ServiceCategory;
  detail: ServiceDetail | null;
};

export const Route = createFileRoute("/services/$slug")({
  validateSearch: z.object({
    serviceId: z.preprocess(sanitizeSearchIdentifier, z.string().optional()),
    categoryId: z.preprocess(sanitizeSearchIdentifier, z.string().optional()),
  }),
  loaderDeps: ({ search }) => ({
    serviceId: search.serviceId,
    categoryId: search.categoryId,
  }),
  loader: async ({ params, deps }): Promise<CategoryPageLoaderData> => {
    const { serviceId, categoryId } = deps;

    const cat = await api.getServiceCategory(params.slug);
    if (!cat) throw notFound();

    let detail: ServiceDetail | null = null;
    if (serviceId) {
      detail =
        (await api.getServiceDetail(
          params.slug,
          "",
          serviceId,
          categoryId || cat.id,
        )) ?? null;
    }

    return { cat, detail };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.detail?.name ?? loaderData?.cat?.title ?? "Service"} — NBM International` },
      { name: "description", content: loaderData?.detail?.summary ?? loaderData?.cat?.tagline ?? "" },
      { property: "og:title", content: `${loaderData?.detail?.name ?? loaderData?.cat?.title ?? ""} | NBM International` },
      { property: "og:description", content: loaderData?.detail?.description ?? loaderData?.cat?.description ?? "" },
    ],
  }),
  errorComponent: ({ error }) => (
    <div className="container-edge pt-40 pb-24">
      <p className="text-clay text-sm uppercase tracking-[0.3em]">Error</p>
      <h1 className="mt-4 font-display text-4xl text-forest-deep">Could not load service</h1>
      <p className="mt-4 text-foreground/70">{error.message}</p>
    </div>
  ),
  notFoundComponent: () => (
    <div className="container-edge pt-40 pb-24">
      <p className="text-clay text-sm uppercase tracking-[0.3em]">404</p>
      <h1 className="mt-4 font-display text-4xl text-forest-deep">Service not found</h1>
      <Button asChild className="mt-6 rounded-full bg-forest-deep text-cream">
        <Link to="/services">Back to all services</Link>
      </Button>
    </div>
  ),
  component: ServiceCategoryPage,
});

function ServiceCategoryPage() {
  const { cat, detail } = Route.useLoaderData();

  const Icon = ICONS[cat.icon] ?? ShieldCheck;
  const visual = getServiceVisual(cat.slug);
  const headingTitle = detail?.name || cat.title;
  const headingSummary = detail?.summary || detail?.description || cat.tagline;
  const contentTitle = detail?.name || cat.title;
  const contentDescription = detail?.description || cat.description;
  const contentHtmlDescription = detail?.htmlDescription;
  const heroImage = detail?.image || visual.image;
  const overviewSummary = detail?.summary || cat.tagline;

  return (
    <>
      <section className="relative pt-40 pb-16 md:pt-48 md:pb-24 overflow-hidden">
        <img src={heroImg} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-deep/45 via-forest-deep/35 to-forest-deep/85" />
        <div className="absolute inset-0 bg-noise opacity-30" />
        <div className="container-edge relative max-w-5xl">
          <Link to="/services" className="text-xs uppercase tracking-[0.3em] text-leaf hover:text-cream">
            ← All services
          </Link>
          <div className="mt-6 flex items-center gap-4">
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-forest-deep/80 text-cream backdrop-blur">
              <Icon className="h-6 w-6" />
            </span>
            <p className="text-xs uppercase tracking-[0.3em] text-cream/70">Service Category</p>
          </div>
          <h1 className="mt-5 font-display text-5xl md:text-7xl text-cream leading-[1.02] text-balance">
            {headingTitle}
          </h1>
          <p className="mt-7 max-w-3xl text-lg text-cream/80 leading-relaxed text-pretty">
            {headingSummary}
          </p>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-cream">
        <div className="container-edge max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(320px,0.75fr)] items-start">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55 }}
              className="overflow-hidden rounded-[2rem] border border-border/60 bg-card shadow-elegant"
            >
              <div className="relative aspect-[16/10] bg-sand/30">
                <img src={heroImage} alt={headingTitle} className="h-full w-full object-cover" loading="eager" />
                <div className="absolute inset-0 bg-gradient-to-tr from-forest-deep/25 via-transparent to-transparent" />
              </div>

              <div className="p-6 md:p-8">
                <p className="text-sm uppercase tracking-[0.28em] text-clay">Overview</p>
                <h2 className="mt-4 font-display text-3xl md:text-4xl text-forest-deep leading-[1.08]">
                  {contentTitle}
                </h2>
                {contentHtmlDescription ? (
                  <div
                    className="mt-4 max-w-3xl text-base md:text-lg text-foreground/75 leading-relaxed space-y-4"
                    dangerouslySetInnerHTML={{ __html: contentHtmlDescription }}
                  />
                ) : (
                  <p className="mt-4 max-w-3xl text-base md:text-lg text-foreground/75 leading-relaxed">
                    {contentDescription}
                  </p>
                )}
                <div className="mt-6 rounded-2xl bg-sand/30 p-5 border border-border/60">
                  <p className="text-sm text-foreground/70 leading-relaxed">{overviewSummary}</p>
                </div>
              </div>
            </motion.div>

            <aside className="lg:sticky lg:top-28 space-y-4">
              <div className="rounded-[1.75rem] border border-border/60 bg-card p-5 shadow-soft">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-forest-deep text-cream">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-[0.28em] text-clay">Service list</p>
                    <p className="text-sm text-foreground/65">Browse this category's services</p>
                  </div>
                </div>

                <div className="minimal-scrollbar mt-5 max-h-[24rem] space-y-2 overflow-y-auto">
                  {cat.items.map((item: ServiceCategory["items"][number]) => (
                    <Link
                      key={item.slug}
                      to={`/services/${cat.slug}/${item.slug}`}
                      search={{ serviceId: item.id, categoryId: cat.id }}
                      className="group flex items-start justify-between rounded-2xl border border-border/60 bg-sand/20 px-4 py-3 hover:border-clay/50 hover:bg-sand/40 transition-colors"
                    >
                      <div>
                        <p className="font-medium text-forest-deep group-hover:text-clay transition-colors">{item.name}</p>
                        <p className="mt-1 text-xs leading-snug text-foreground/60">{item.summary}</p>
                      </div>
                      <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-clay opacity-70" />
                    </Link>
                  ))}
                </div>
              </div>

              <div className="rounded-[1.75rem] bg-gradient-forest text-cream p-6 md:p-7 shadow-elegant overflow-hidden relative">
                <div className="absolute inset-0 bg-noise opacity-20" />
                <div className="relative">
                  <p className="text-xs uppercase tracking-[0.28em] text-leaf">Need help?</p>
                  <h2 className="mt-3 font-display text-2xl leading-tight">We can tailor the scope to your needs.</h2>
                  <Button asChild className="mt-6 rounded-full bg-cream text-forest-deep hover:bg-leaf h-11 px-6">
                    <Link to="/contact">Request a quote <ArrowRight className="ml-2 h-4 w-4" /></Link>
                  </Button>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="py-16 bg-forest-deep text-cream relative overflow-hidden">
        <div className="absolute inset-0 bg-noise opacity-25" />
        <div className="container-edge relative flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-leaf">Ready to start?</p>
            <h3 className="mt-3 font-display text-3xl md:text-4xl">Get a tailored proposal in 24 hours.</h3>
          </div>
          <Button asChild size="lg" className="rounded-full bg-cream text-forest-deep hover:bg-leaf h-12 px-7">
            <Link to="/contact">Request a quote <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
      </section>
    </>
  );
}
