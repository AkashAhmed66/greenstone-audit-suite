import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect } from "react";
import { ArrowRight, CheckCircle2, ChevronRight, ShieldCheck, Lightbulb, FileBarChart, Leaf, GraduationCap, Calculator, Cpu, type LucideIcon } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { api, type ServiceDetail } from "@/lib/api";
import { getServiceVisual } from "@/lib/service-media";
import heroImg from "@/assets/hero-forest.jpg";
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

const extractRawData = (payload: unknown): Record<string, unknown> | null => {
  if (!payload || typeof payload !== "object") return null;
  const container = payload as Record<string, unknown>;
  const candidate = container.data ?? container.result;
  if (candidate && typeof candidate === "object") return candidate as Record<string, unknown>;
  return null;
};

type LoaderData = {
  detail: ServiceDetail;
  rawResponse: unknown | null;
};

export const Route = createFileRoute("/services/$slug/$serviceSlug")({
  validateSearch: z.object({
    serviceId: z.preprocess(sanitizeSearchIdentifier, z.string().optional()),
    categoryId: z.preprocess(sanitizeSearchIdentifier, z.string().optional()),
  }),
  loaderDeps: ({ search }) => ({
    serviceId: search.serviceId,
    categoryId: search.categoryId,
  }),
  loader: async ({ params, deps }): Promise<LoaderData> => {
    const { serviceId, categoryId } = deps;

    if (import.meta.env.DEV) {
      console.log("[service-flow] route.detail.loader.start", {
        categorySlug: params.slug,
        serviceSlug: params.serviceSlug,
        serviceId,
        categoryId,
      });
    }
    const rawResponse = serviceId ? await api.getServiceDetailRaw(serviceId) : null;

    const detail = await api.getServiceDetail(
      params.slug,
      params.serviceSlug,
      serviceId,
      categoryId,
    );
    if (!detail) throw notFound();
    if (import.meta.env.DEV) {
      console.log("[service-flow] route.detail.loader.success", {
        categorySlug: detail.categorySlug,
        categoryId: detail.categoryId,
        serviceSlug: detail.slug,
        serviceId: detail.id,
        relatedCount: detail.items.length,
        detail
      });
    }
    return {
      detail,
      rawResponse,
    };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.detail?.name ?? "Service"} — NBM International` },
      { name: "description", content: loaderData?.detail?.summary ?? loaderData?.detail?.description ?? "" },
      { property: "og:title", content: `${loaderData?.detail?.name ?? "Service"} | NBM International` },
      { property: "og:description", content: loaderData?.detail?.summary ?? loaderData?.detail?.description ?? "" },
    ],
  }),
  notFoundComponent: () => (
    <div className="container-edge pt-40 pb-24">
      <p className="text-clay text-sm uppercase tracking-[0.3em]">404</p>
      <h1 className="mt-4 font-display text-4xl text-forest-deep">Service detail not found</h1>
      <Button asChild className="mt-6 rounded-full bg-forest-deep text-cream">
        <Link to="/services">Back to services</Link>
      </Button>
    </div>
  ),
  component: ServiceDetailPage,
});

function ServiceDetailPage() {
  const { detail, rawResponse } = Route.useLoaderData();
  const search = Route.useSearch();

  useEffect(() => {
    const serviceId = search.serviceId || "71";
    const endpoint = `https://portal.nbm-intl.com/api/service-details/${serviceId}`;
    console.log("[service-flow] route.detail.page.use-effect.fetch.start.akash.ira",)
    void fetch(endpoint, {
      method: "GET",
      headers: { Accept: "application/json" },
    })
      .then(async (response) => {
        const payload = (await response.json()) as unknown;
        console.log("[service-flow] route.detail.page.use-effect.fetch.complete-response", {
          endpoint,
          status: response.status,
          ok: response.ok,
          payload,
          response
        });
      })
      .catch((error: unknown) => {
        console.log("[service-flow] route.detail.page.use-effect.fetch.error", {
          endpoint,
          error,
        });
      });
  }, []);

  const rawMainData = extractRawData(rawResponse);
  const name = typeof rawMainData?.title === "string" && rawMainData.title.trim() ? rawMainData.title : detail.name;
  const summary =
    (typeof rawMainData?.shortDesc === "string" && rawMainData.shortDesc.trim()) ||
    (typeof rawMainData?.summary === "string" && rawMainData.summary.trim()) ||
    detail.summary ||
    detail.description;
  const htmlDescription =
    (typeof rawMainData?.description === "string" && rawMainData.description.trim()) || detail.htmlDescription || detail.description;
  const description = (typeof rawMainData?.description === "string" && rawMainData.description.trim()) || detail.description;
  const imagePath =
    (typeof rawMainData?.singleThumb === "string" && rawMainData.singleThumb.trim()) ||
    (typeof rawMainData?.thumb === "string" && rawMainData.thumb.trim()) ||
    "";
  const resolvedImage = imagePath
    ? /^https?:\/\//i.test(imagePath)
      ? imagePath
      : `https://portal.nbm-intl.com/${imagePath.replace(/^\/+/, "")}`
    : detail.image;

  useEffect(() => {
    if (!import.meta.env.DEV) return;
    console.log("[service-flow] route.detail.page.service-id", {
      passedServiceId: search.serviceId,
    });
    console.log("[service-flow] route.detail.page.render", {
      categorySlug: detail.categorySlug,
      categoryId: detail.categoryId,
      serviceSlug: detail.slug,
      serviceId: detail.id,
      relatedCount: detail.items.length,
    });
  }, [detail.categoryId, detail.categorySlug, detail.id, detail.items.length, detail.slug, search.serviceId]);

  const visual = getServiceVisual(detail.categorySlug);
  const Icon = ICONS[detail.icon] ?? ShieldCheck;
  const heroImage = resolvedImage || detail.image || visual.image || heroImg;
  const contentImage = resolvedImage || detail.image || visual.image;

  return (
    <>
      <section className="relative pt-40 pb-16 md:pt-48 md:pb-24 overflow-hidden">
        <img src={heroImage} alt={detail.name} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-deep/45 via-forest-deep/35 to-forest-deep/85" />
        <div className="absolute inset-0 bg-noise opacity-30" />
        <div className="container-edge relative max-w-5xl">
          <Link to={`/services/${detail.categorySlug}`} className="text-xs uppercase tracking-[0.3em] text-leaf hover:text-cream">
            ← {detail.categoryTitle}
          </Link>
          <div className="mt-6 flex items-center gap-4">
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-forest-deep/80 text-cream backdrop-blur">
              <Icon className="h-6 w-6" />
            </span>
            <p className="text-xs uppercase tracking-[0.3em] text-cream/70">Service Detail</p>
          </div>
          <h1 className="mt-5 font-display text-5xl md:text-7xl text-cream leading-[1.02] text-balance">
            {name}
          </h1>
          <p className="mt-7 max-w-3xl text-lg text-cream/80 leading-relaxed text-pretty">
            {summary}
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
                <img src={contentImage} alt={detail.name} className="h-full w-full object-cover" loading="eager" />
                <div className="absolute inset-0 bg-gradient-to-tr from-forest-deep/25 via-transparent to-transparent" />
              </div>

              <div className="p-6 md:p-8">
                <p className="text-sm uppercase tracking-[0.28em] text-clay">Overview</p>
                <h2 className="mt-4 font-display text-3xl md:text-4xl text-forest-deep leading-[1.08]">
                  {name}
                </h2>
                {htmlDescription ? (
                  <div
                    className="mt-4 max-w-3xl text-base md:text-lg text-foreground/75 leading-relaxed space-y-4"
                    dangerouslySetInnerHTML={{ __html: htmlDescription }}
                  />
                ) : (
                  <p className="mt-4 max-w-3xl text-base md:text-lg text-foreground/75 leading-relaxed">
                    {description}
                  </p>
                )}
                <div className="mt-6 rounded-2xl bg-sand/30 p-5 border border-border/60">
                  <p className="text-sm text-foreground/70 leading-relaxed">
                    {summary}
                  </p>
                </div>

                <div className="minimal-scrollbar mt-6 rounded-2xl bg-foreground/95 p-5 border border-border/60 overflow-auto">
                  <p className="text-xs uppercase tracking-[0.24em] text-cream/70">Complete API Response</p>
                  <pre className="mt-3 text-xs text-cream/90 whitespace-pre-wrap break-words">{JSON.stringify(rawResponse, null, 2)}</pre>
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
                    <p className="text-sm text-foreground/65">Browse the rest of the category</p>
                  </div>
                </div>

                <div className="minimal-scrollbar mt-5 max-h-[24rem] space-y-2 overflow-y-auto">
                  {detail.items.map((item: ServiceDetail["items"][number]) => (
                    <Link
                      key={item.slug}
                      to={`/services/${detail.categorySlug}/${item.slug}`}
                      search={{ serviceId: item.id, categoryId: detail.categoryId }}
                      className={`group flex items-start justify-between rounded-2xl border px-4 py-3 transition-colors ${
                        item.slug === detail.slug
                          ? "border-forest-deep bg-forest-deep text-cream"
                          : "border-border/60 bg-sand/20 hover:border-clay/50 hover:bg-sand/40"
                      }`}
                    >
                      <div>
                        <p className={`font-medium ${item.slug === detail.slug ? "text-cream" : "text-forest-deep group-hover:text-clay"}`}>
                          {item.name}
                        </p>
                        <p className={`mt-1 text-xs leading-snug ${item.slug === detail.slug ? "text-cream/75" : "text-foreground/60"}`}>
                          {item.summary}
                        </p>
                      </div>
                      <ChevronRight className={`mt-0.5 h-4 w-4 shrink-0 ${item.slug === detail.slug ? "text-cream" : "text-clay"}`} />
                    </Link>
                  ))}
                </div>
              </div>

              <div className="rounded-[1.75rem] bg-gradient-forest text-cream p-6 md:p-7 shadow-elegant overflow-hidden relative">
                <div className="absolute inset-0 bg-noise opacity-20" />
                <div className="relative">
                  <p className="text-xs uppercase tracking-[0.28em] text-leaf">Need this service?</p>
                  <h2 className="mt-3 font-display text-2xl leading-tight">Talk to a specialist for a tailored scope.</h2>
                  <p className="mt-3 text-sm text-cream/75 leading-relaxed">
                    We can align the service scope, timeline and deliverables to your audit or advisory needs.
                  </p>
                  <Button asChild className="mt-6 rounded-full bg-cream text-forest-deep hover:bg-leaf h-11 px-6">
                    <Link to="/contact">Request a quote <ArrowRight className="ml-2 h-4 w-4" /></Link>
                  </Button>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

    </>
  );
}
