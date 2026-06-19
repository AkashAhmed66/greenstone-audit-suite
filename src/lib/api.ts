/**
 * Mock API layer — imitates async fetch responses while reading from local JSON.
 * Swap these functions with real fetch() calls when the backend is ready;
 * the rest of the app does not need to change.
 */
import servicesData from "@/data/services.json";
import certificatesData from "@/data/certificates.json";
import sustainabilityData from "@/data/sustainability.json";
import trainingsData from "@/data/trainings.json";

const CERTIFICATE_VERIFY_API = import.meta.env.VITE_CERTIFICATE_VERIFY_API?.trim();
const CERTIFICATE_API_KEY = import.meta.env.VITE_CERTIFICATE_API_KEY?.trim();

export type ServiceItem = {
  id?: string;
  slug: string;
  name: string;
  summary: string;
  description?: string;
  image?: string;
};
export type ServiceCategory = {
  id?: string;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  icon: string;
  items: ServiceItem[];
};

export type ServiceDetail = {
  id?: string;
  categoryId?: string;
  categorySlug: string;
  categoryTitle: string;
  slug: string;
  name: string;
  summary: string;
  description: string;
  htmlDescription?: string;
  image?: string;
  icon: string;
  items: ServiceItem[];
};

export type Certificate = {
  id: string;
  holder: string;
  standard: string;
  scope: string;
  issuedOn: string;
  expiresOn: string;
  status: "Valid" | "Expired" | "Suspended";
  country: string;
  pdfUrl?: string;
};

export type SustainabilityPayload = typeof sustainabilityData;

export type SustainabilityReportItem = {
  title: string;
  link: string;
  thumb: string;
};

export type SustainabilityReportCategory = {
  title: string;
  reports: SustainabilityReportItem[];
};

export type SustainabilityNewsItem = {
  title: string;
  link: string;
  thumb: string;
};

export type TrainingCourse = {
  slug: string;
  title: string;
  category: string;
  duration: string;
  level: string;
  format: string;
  summary: string;
};

export type TrainingSchedule = {
  id: string;
  courseSlug: string;
  courseTitle: string;
  startDate: string;
  endDate: string;
  city: string;
  venue: string;
  seats: number;
  fee: string;
  status: string;
};

export type Project = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  description: string;
  image: string;
  clientName: string;
  location: string;
  duration: string;
  status: string;
  categoryId?: string;
  categoryTitle: string;
  categorySlug: string;
  serviceTypeId?: string;
  serviceTypeTitle: string;
  serviceTypeSlug: string;
};

export type ProjectGroup = {
  slug: string;
  title: string;
  serviceTypeTitle: string;
  serviceTypeSlug: string;
  projects: Project[];
};

const delay = <T,>(value: T, ms = 250): Promise<T> =>
  new Promise((resolve) => setTimeout(() => resolve(value), ms));

const serviceFlowLog = (_event: string, _payload?: unknown) => {};

const serviceFlowWarn = (_event: string, _payload?: unknown) => {};

const slugify = (value: string) =>
  value
    .toLowerCase()
    .trim()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const isRecord = (value: unknown): value is Record<string, unknown> =>
  !!value && typeof value === "object" && !Array.isArray(value);

const getString = (value: unknown): string => (typeof value === "string" ? value : "");

const normalizeIdentifier = (value: string): string => {
  let normalized = value.trim();

  try {
    normalized = decodeURIComponent(normalized);
  } catch {
    // Keep original if the value is not URI encoded.
  }

  while (
    (normalized.startsWith('"') && normalized.endsWith('"')) ||
    (normalized.startsWith("'") && normalized.endsWith("'"))
  ) {
    normalized = normalized.slice(1, -1).trim();
  }

  return normalized;
};

const getIdentifierString = (value: unknown): string | undefined => {
  if (typeof value === "string") {
    const trimmed = normalizeIdentifier(value);
    return trimmed || undefined;
  }
  if (typeof value === "number" && Number.isFinite(value)) {
    return String(value);
  }
  return undefined;
};

const normalizeServiceItem = (raw: unknown): ServiceItem | null => {
  if (!isRecord(raw)) return null;

  const name = getString(raw.name ?? raw.title);
  const summary = getString(raw.summary ?? raw.shortDesc ?? raw.short ?? raw.description);
  if (!name) return null;

  return {
    id: getIdentifierString(raw.id),
    slug: getString(raw.slug) || slugify(name),
    name,
    summary,
    description: getString(raw.description),
    image: toAbsolutePortalUrl(raw.singleThumb ?? raw.thumb ?? raw.image),
  };
};

const normalizeServiceCategory = (raw: unknown): ServiceCategory | null => {
  if (!isRecord(raw)) return null;

  const title = getString(raw.title);
  const slug = getString(raw.slug) || slugify(title);
  const tagline = getString(raw.tagline ?? raw.shortDesc);
  const description = getString(raw.description);
  const icon = getString(raw.icon);

  const nestedServiceCategory = Array.isArray(raw.service_category) ? raw.service_category[0] : null;
  const nestedServices = isRecord(nestedServiceCategory) && Array.isArray(nestedServiceCategory.services)
    ? nestedServiceCategory.services
    : [];

  const rawItems = Array.isArray(raw.items)
    ? raw.items
    : Array.isArray(raw.services)
      ? raw.services
      : nestedServices.length
        ? nestedServices
        : [];

  const items = rawItems.map((item : any) => normalizeServiceItem(item)).filter((item : any): item is ServiceItem => Boolean(item));

  if (!title) return null;

  return {
    id: getIdentifierString(raw.id ?? raw.service_category_id ?? raw.serviceCategoryId),
    slug,
    title,
    tagline,
    description,
    icon,
    items,
  };
};

const flattenServiceDetails = (categories: ServiceCategory[]): ServiceDetail[] =>
  categories.flatMap((category) =>
    category.items.map((item) => ({
      id: item.id,
      categorySlug: category.slug,
      categoryTitle: category.title,
      slug: item.slug,
      name: item.name,
      summary: item.summary || item.description || category.description || "Service offering",
      description: item.description || category.description,
      htmlDescription: item.description || category.description,
      image: item.image,
      icon: category.icon,
      items: category.items,
    })),
  );

const stripHtml = (value: string) => value.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();

const toSummaryFromDescription = (value: string, fallback = "") => {
  const plain = stripHtml(value);
  if (!plain) return fallback;
  return plain.length > 180 ? `${plain.slice(0, 177)}...` : plain;
};

type ApiServiceDetailPayload = {
  id?: string;
  title: string;
  shortDesc?: string;
  description: string;
  singleThumb: string;
  serviceCategoryId?: string;
};

const serviceDetailPayloadCache = new Map<string, ApiServiceDetailPayload>();

const normalizeServiceDetailPayload = (raw: unknown): ApiServiceDetailPayload | null => {
  if (!isRecord(raw)) return null;

  const title = getString(raw.title ?? raw.name);
  const shortDesc = getString(raw.shortDesc ?? raw.summary ?? raw.short);
  const description = getString(raw.description);
  const singleThumb = toAbsolutePortalUrl(raw.singleThumb ?? raw.thumb ?? raw.image);

  if (!title) return null;

  return {
    id: getIdentifierString(raw.id),
    title,
    shortDesc,
    description,
    singleThumb,
    serviceCategoryId: getIdentifierString(raw.service_category_id ?? raw.serviceCategoryId),
  };
};

const extractServiceDetailData = (payload: unknown): unknown =>
  isRecord(payload) ? payload.data ?? payload.result ?? payload : payload;

const seedServiceDetailPayloadCache = (payload: unknown): ApiServiceDetailPayload | null => {
  const normalized = normalizeServiceDetailPayload(extractServiceDetailData(payload));
  if (!normalized?.id) return normalized;

  serviceDetailPayloadCache.set(normalized.id, normalized);
  serviceFlowLog("service-detail.cache.seed", {
    serviceId: normalized.id,
    title: normalized.title,
  });
  return normalized;
};

const fetchServiceDetailFromApi = async (id: string): Promise<ApiServiceDetailPayload | null> => {
  serviceFlowLog("api.service-detail.fetch.start", { id });
  try {
    const response = await fetch(`${PORTAL_BASE_URL}/api/service-details/${id}`, {
      method: "GET",
      headers: { Accept: "application/json" },
    });

    serviceFlowLog("api.service-detail.fetch.response", { id, ok: response.ok, status: response.status });

    if (!response.ok) return null;

    const payload = (await response.json()) as unknown;
    const normalized = seedServiceDetailPayloadCache(payload);
    serviceFlowLog("api.service-detail.fetch.success", {
      id,
      found: Boolean(normalized),
      title: normalized?.title,
      serviceCategoryId: normalized?.serviceCategoryId,
    });
    return normalized;
  } catch {
    serviceFlowWarn("api.service-detail.fetch.error", { id });
    return null;
  }
};

const fetchServiceDetailRawFromApi = async (id: string): Promise<unknown | null> => {
  const resolvedId = getIdentifierString(id);
  if (!resolvedId) return null;

  serviceFlowLog("api.service-detail.raw-fetch.start", { id: resolvedId });
  try {
    const response = await fetch(`${PORTAL_BASE_URL}/api/service-details/${resolvedId}`, {
      method: "GET",
      headers: { Accept: "application/json" },
    });

    serviceFlowLog("api.service-detail.raw-fetch.response", {
      id: resolvedId,
      ok: response.ok,
      status: response.status,
    });

    if (!response.ok) return null;

    const payload = (await response.json()) as unknown;
    return payload;
  } catch {
    serviceFlowWarn("api.service-detail.raw-fetch.error", { id: resolvedId });
    return null;
  }
};

const fetchCategoryWiseServicesFromApi = async (categoryId: string): Promise<ServiceItem[]> => {
  serviceFlowLog("api.category-services.fetch.start", { categoryId });
  try {
    const response = await fetch(`${PORTAL_BASE_URL}/api/category-wise-service/${categoryId}`, {
      method: "GET",
      headers: { Accept: "application/json" },
    });

    serviceFlowLog("api.category-services.fetch.response", {
      categoryId,
      ok: response.ok,
      status: response.status,
    });

    if (!response.ok) return [];

    const payload = (await response.json()) as unknown;
    const target = isRecord(payload) ? payload.data ?? payload.result ?? payload : payload;
    if (!Array.isArray(target)) return [];

    const normalized = target
      .map((entry) => normalizeServiceItem(entry))
      .filter((entry): entry is ServiceItem => Boolean(entry));
    serviceFlowLog("api.category-services.fetch.success", { categoryId, count: normalized.length });
    return normalized;
  } catch {
    serviceFlowWarn("api.category-services.fetch.error", { categoryId });
    return [];
  }
};

const toValidDate = (value: unknown, fallback: string) => {
  if (typeof value !== "string") return fallback;
  return Number.isNaN(new Date(value).getTime()) ? fallback : value;
};

const normalizeStatus = (value: unknown): Certificate["status"] => {
  const status = typeof value === "string" ? value.trim().toLowerCase() : "";
  if (status === "valid") return "Valid";
  if (status === "suspended") return "Suspended";
  return "Expired";
};

const normalizeCertificate = (raw: unknown): Certificate | null => {
  if (!raw || typeof raw !== "object") return null;

  const data = raw as Record<string, unknown>;

  const id =
    data.id ??
    data.certificateId ??
    data.certificate_id ??
    data.certificateNumber ??
    data.certificate_number;

  const holder = data.holder ?? data.holderName ?? data.company ?? data.clientName ?? data.organization;
  const standard = data.standard ?? data.scheme ?? data.type ?? data.certificateType;
  const scope = data.scope ?? data.auditScope ?? data.description;
  const issuedOn = data.issuedOn ?? data.issueDate ?? data.issued_at;
  const expiresOn = data.expiresOn ?? data.expiryDate ?? data.expires_at;
  const status = data.status;
  const country = data.country ?? data.countryName;
  const pdfUrl = data.pdfUrl ?? data.certificateUrl ?? data.url;

  if (
    typeof id !== "string" ||
    typeof holder !== "string" ||
    typeof standard !== "string" ||
    typeof scope !== "string"
  ) {
    return null;
  }

  return {
    id,
    holder,
    standard,
    scope,
    issuedOn: toValidDate(issuedOn, new Date().toISOString()),
    expiresOn: toValidDate(expiresOn, new Date().toISOString()),
    status: normalizeStatus(status),
    country: typeof country === "string" ? country : "Unknown",
    pdfUrl: typeof pdfUrl === "string" ? pdfUrl : undefined,
  };
};

const createVerifyApiUrl = (id: string): URL | null => {
  if (!CERTIFICATE_VERIFY_API) return null;

  try {
    const url = new URL(CERTIFICATE_VERIFY_API);
    url.searchParams.set("id", id);
    return url;
  } catch {
    if (typeof window === "undefined") return null;
    const url = new URL(CERTIFICATE_VERIFY_API, window.location.origin);
    url.searchParams.set("id", id);
    return url;
  }
};

const fetchCertificateFromApi = async (id: string): Promise<Certificate | null> => {
  const verifyUrl = createVerifyApiUrl(id);
  if (!verifyUrl) return null;

  try {
    const response = await fetch(verifyUrl, {
      method: "GET",
      headers: {
        Accept: "application/json",
        ...(CERTIFICATE_API_KEY ? { "x-api-key": CERTIFICATE_API_KEY } : {}),
      },
    });

    if (!response.ok) return null;

    const payload = (await response.json()) as Record<string, unknown>;
    const target = payload.data ?? payload.certificate ?? payload.result ?? payload;
    return normalizeCertificate(target);
  } catch {
    return null;
  }
};

const fetchServicesFromApi = async (): Promise<ServiceCategory[]> => {
  serviceFlowLog("api.service-categories.fetch.start");
  try {
    const response = await fetch(`${PORTAL_BASE_URL}/api/services`, {
      method: "GET",
      headers: { Accept: "application/json" },
    });

    serviceFlowLog("api.service-categories.fetch.response", { ok: response.ok, status: response.status });

    if (!response.ok) return [];

    const payload = (await response.json()) as unknown;
    const rawCategories = Array.isArray(payload)
      ? payload
      : isRecord(payload) && Array.isArray(payload.data)
        ? payload.data
        : isRecord(payload) && Array.isArray(payload.services)
          ? payload.services
          : [];

    const normalized = rawCategories
      .map((item) => normalizeServiceCategory(item))
      .filter((item): item is ServiceCategory => Boolean(item));
    serviceFlowLog("api.service-categories.fetch.success", { count: normalized.length });
    return normalized;
  } catch {
    serviceFlowWarn("api.service-categories.fetch.error");
    return [];
  }
};

const PORTAL_BASE_URL = "https://portal.nbm-intl.com";

const toAbsolutePortalUrl = (value: unknown): string => {
  if (typeof value !== "string" || !value.trim()) return "";
  if (/^https?:\/\//i.test(value)) return value;
  return `${PORTAL_BASE_URL}/${value.replace(/^\/+/, "")}`;
};

const normalizeReportCategory = (raw: unknown): SustainabilityReportCategory | null => {
  if (!raw || typeof raw !== "object") return null;
  const data = raw as Record<string, unknown>;

  const title = data.title;
  const reports = Array.isArray(data.reports) ? data.reports : [];

  if (typeof title !== "string") return null;

  const normalizedReports: SustainabilityReportItem[] = reports
    .map((report) => {
      if (!report || typeof report !== "object") return null;
      const r = report as Record<string, unknown>;
      const reportTitle = r.title;
      const reportLink = toAbsolutePortalUrl(r.link);
      const reportThumb = toAbsolutePortalUrl(r.thumb);

      if (typeof reportTitle !== "string" || !reportLink) return null;

      return {
        title: reportTitle,
        link: reportLink,
        thumb: reportThumb,
      };
    })
    .filter((report): report is SustainabilityReportItem => Boolean(report));

  return {
    title,
    reports: normalizedReports,
  };
};

const normalizeNewsItem = (raw: unknown): SustainabilityNewsItem | null => {
  if (!raw || typeof raw !== "object") return null;
  const data = raw as Record<string, unknown>;

  const title = data.title;
  const link = toAbsolutePortalUrl(data.link);
  const thumb = toAbsolutePortalUrl(data.thumb);

  if (typeof title !== "string" || !link) return null;

  return {
    title,
    link,
    thumb,
  };
};

const fetchReportCategoriesFromApi = async (): Promise<SustainabilityReportCategory[]> => {
  try {
    const response = await fetch(`${PORTAL_BASE_URL}/api/report-categories`, {
      method: "GET",
      headers: { Accept: "application/json" },
    });

    if (!response.ok) return [];

    const payload = (await response.json()) as unknown;
    if (!Array.isArray(payload)) return [];

    return payload
      .map((item) => normalizeReportCategory(item))
      .filter((item): item is SustainabilityReportCategory => Boolean(item));
  } catch {
    return [];
  }
};

const fetchNewsFromApi = async (): Promise<SustainabilityNewsItem[]> => {
  try {
    const response = await fetch(`${PORTAL_BASE_URL}/api/news`, {
      method: "GET",
      headers: { Accept: "application/json" },
    });

    if (!response.ok) return [];

    const payload = (await response.json()) as unknown;
    if (!Array.isArray(payload)) return [];

    return payload
      .map((item) => normalizeNewsItem(item))
      .filter((item): item is SustainabilityNewsItem => Boolean(item));
  } catch {
    return [];
  }
};

const normalizeProject = (raw: unknown): Project | null => {
  if (!isRecord(raw)) return null;

  const title = getString(raw.title ?? raw.name);
  if (!title) return null;

  const description = getString(raw.description);
  const category = isRecord(raw.service_category) ? raw.service_category : undefined;
  const serviceType = category && isRecord(category.service_type) ? category.service_type : undefined;

  const categoryTitle = getString(category?.title) || "Other";
  const serviceTypeTitle = getString(serviceType?.title);

  return {
    id: getIdentifierString(raw.id) ?? slugify(title),
    slug: slugify(title),
    title,
    summary: toSummaryFromDescription(description, ""),
    description,
    image: toAbsolutePortalUrl(raw.image ?? raw.thumb ?? raw.singleThumb),
    clientName: getString(raw.clientName ?? raw.client_name ?? raw.client),
    location: getString(raw.location),
    duration: getString(raw.duration),
    status: getString(raw.status),
    categoryId: getIdentifierString(category?.id ?? raw.service_category_id),
    categoryTitle,
    categorySlug: slugify(categoryTitle),
    serviceTypeId: getIdentifierString(serviceType?.id),
    serviceTypeTitle,
    serviceTypeSlug: serviceTypeTitle ? slugify(serviceTypeTitle) : "",
  };
};

const fetchProjectsFromApi = async (): Promise<Project[]> => {
  try {
    const response = await fetch(`${PORTAL_BASE_URL}/api/projects`, {
      method: "GET",
      headers: { Accept: "application/json" },
    });

    if (!response.ok) return [];

    const payload = (await response.json()) as unknown;
    const rawProjects = Array.isArray(payload)
      ? payload
      : isRecord(payload) && Array.isArray(payload.data)
        ? payload.data
        : isRecord(payload) && Array.isArray(payload.projects)
          ? payload.projects
          : [];

    return rawProjects
      .map((item) => normalizeProject(item))
      .filter((item): item is Project => Boolean(item));
  } catch {
    return [];
  }
};

export const groupProjectsByCategory = (projects: Project[]): ProjectGroup[] => {
  const groups = new Map<string, ProjectGroup>();
  for (const project of projects) {
    const existing = groups.get(project.categorySlug);
    if (existing) {
      existing.projects.push(project);
      continue;
    }
    groups.set(project.categorySlug, {
      slug: project.categorySlug,
      title: project.categoryTitle,
      serviceTypeTitle: project.serviceTypeTitle,
      serviceTypeSlug: project.serviceTypeSlug,
      projects: [project],
    });
  }
  return Array.from(groups.values());
};

export const api = {
  getServiceCategories: async (): Promise<ServiceCategory[]> => {
    serviceFlowLog("service-categories.resolve.start");
    const apiCategories = await fetchServicesFromApi();
    if (apiCategories.length) {
      serviceFlowLog("service-categories.resolve.source", { source: "api", count: apiCategories.length });
      return apiCategories;
    }

    const fallbackCategories = (servicesData.categories as unknown[])
      .map((item) => normalizeServiceCategory(item))
      .filter((item): item is ServiceCategory => Boolean(item));

    serviceFlowWarn("service-categories.resolve.source", {
      source: "fallback-json",
      count: fallbackCategories.length,
    });

    return delay(fallbackCategories, 200);
  },
  getServiceCategory: async (slug: string): Promise<ServiceCategory | undefined> => {
    serviceFlowLog("service-category.resolve.start", { slug });
    const categories = await api.getServiceCategories();
    const category = categories.find((c) => c.slug === slug);
    serviceFlowLog("service-category.resolve.result", {
      slug,
      found: Boolean(category),
      categoryId: category?.id,
    });
    return category;
  },
  getServiceDetail: async (
    categorySlug: string,
    serviceSlug: string,
    serviceId?: string,
    categoryIdFromSearch?: string,
  ): Promise<ServiceDetail | undefined> => {
    const resolvedServiceId = getIdentifierString(serviceId);
    const resolvedCategoryId = getIdentifierString(categoryIdFromSearch);

    serviceFlowLog("service-detail.resolve.start", {
      categorySlug,
      serviceSlug,
      serviceId,
      resolvedServiceId,
      categoryIdFromSearch,
      resolvedCategoryId,
    });
    const categories = await api.getServiceCategories();
    const category = categories.find((c) => c.slug === categorySlug);
    if (!category) {
      serviceFlowWarn("service-detail.resolve.category-missing", { categorySlug });
      return undefined;
    }

    // If serviceId is provided, prioritize fetching via API
    if (resolvedServiceId) {
      const cachedDetail = serviceDetailPayloadCache.get(resolvedServiceId);
      if (cachedDetail) {
        serviceFlowLog("service-detail.resolve.cache-hit", {
          serviceId: resolvedServiceId,
          title: cachedDetail.title,
        });
      }

      serviceFlowLog("service-detail.resolve.try-remote", { serviceId: resolvedServiceId, categorySlug });
      const remoteDetail = cachedDetail ?? (await fetchServiceDetailFromApi(resolvedServiceId));
      if (remoteDetail) {
        // API detail found - use it as primary source
        const categoryId = resolvedCategoryId || remoteDetail.serviceCategoryId || category.id;
        
        // Fetch related items for sidebar
        let relatedItems = category.items;
        if (categoryId) {
          const fetchedRelated = await fetchCategoryWiseServicesFromApi(categoryId);
          if (fetchedRelated.length) relatedItems = fetchedRelated;
        }

        const normalizedRelated = relatedItems.map((entry) => ({
          ...entry,
          summary: entry.summary || toSummaryFromDescription(entry.description || "", "Service offering"),
        }));

        serviceFlowLog("service-detail.resolve.remote-success", {
          serviceId: resolvedServiceId,
          resolvedSlug: slugify(remoteDetail.title),
          relatedCount: normalizedRelated.length,
        });

        return {
          id: remoteDetail.id || resolvedServiceId,
          categoryId,
          categorySlug: category.slug,
          categoryTitle: category.title,
          slug: slugify(remoteDetail.title),
          name: remoteDetail.title,
          summary: remoteDetail.shortDesc || toSummaryFromDescription(remoteDetail.description, category.tagline),
          description: remoteDetail.description,
          htmlDescription: remoteDetail.description,
          image: remoteDetail.singleThumb,
          icon: category.icon,
          items: normalizedRelated.length ? normalizedRelated : category.items,
        };
      }
      serviceFlowWarn("service-detail.resolve.remote-miss", { serviceId: resolvedServiceId, serviceSlug });
    }

    // Fallback: use local data if no serviceId or API fails
    const itemById = resolvedServiceId ? category.items.find((entry) => entry.id === resolvedServiceId) : undefined;
    const itemBySlug = category.items.find((entry) => entry.slug === serviceSlug);
    const item = itemById || itemBySlug;

    if (!item) {
      serviceFlowWarn("service-detail.resolve.fallback-miss", {
        serviceId,
        serviceSlug,
        categorySlug,
      });
      return undefined;
    }

    let relatedItems = category.items;
    const categoryId = resolvedCategoryId || category.id;
    if (categoryId) {
      const fetchedRelated = await fetchCategoryWiseServicesFromApi(categoryId);
      if (fetchedRelated.length) relatedItems = fetchedRelated;
    }

    const normalizedRelated = relatedItems.map((entry) => ({
      ...entry,
      summary: entry.summary || toSummaryFromDescription(entry.description || "", "Service offering"),
    }));

    const htmlDescription = item.description || category.description;

    serviceFlowLog("service-detail.resolve.fallback-success", {
      itemId: item.id,
      itemSlug: item.slug,
      categorySlug,
      relatedCount: normalizedRelated.length,
    });

    return {
      id: item.id,
      categoryId,
      categorySlug: category.slug,
      categoryTitle: category.title,
      slug: item.slug,
      name: item.name,
      summary: item.summary || toSummaryFromDescription(htmlDescription, category.tagline),
      description: toSummaryFromDescription(htmlDescription, category.description),
      htmlDescription,
      image: item.image,
      icon: category.icon,
      items: normalizedRelated.length ? normalizedRelated : category.items,
    };
  },
  getServiceDetailRaw: async (serviceId?: string): Promise<unknown | null> => {
    if (!serviceId) return null;
    const payload = await fetchServiceDetailRawFromApi(serviceId);
    if (payload) seedServiceDetailPayloadCache(payload);
    return payload;
  },
  seedServiceDetailFromRaw: (payload: unknown): void => {
    seedServiceDetailPayloadCache(payload);
  },
  getServiceDetails: async (id: string): Promise<ServiceDetail | undefined> => {
    const categories = await api.getServiceCategories();
    const details = flattenServiceDetails(categories);
    return details.find((detail) => detail.slug === id);
  },
  verifyCertificate: async (id: string): Promise<Certificate | null> => {
    const trimmed = id.trim();
    if (!trimmed) return null;

    const apiCertificate = await fetchCertificateFromApi(trimmed);
    if (apiCertificate) return apiCertificate;

    const fallbackMatch = (certificatesData.certificates as Certificate[]).find(
      (c) => c.id.toLowerCase() === trimmed.toLowerCase(),
    );
    return delay(fallbackMatch ?? null, 300);
  },
  getSustainability: (): Promise<SustainabilityPayload> => delay(sustainabilityData),
  getSustainabilityReportCategories: async (): Promise<SustainabilityReportCategory[]> => {
    const apiData = await fetchReportCategoriesFromApi();
    if (apiData.length) return apiData;

    const fallbackReports = (sustainabilityData.reports ?? []).map((r) => ({
      title: r.year,
      reports: [
        {
          title: r.title,
          link: "#",
          thumb: "",
        },
      ],
    }));

    return delay(fallbackReports, 150);
  },
  getSustainabilityNews: async (): Promise<SustainabilityNewsItem[]> => {
    const apiData = await fetchNewsFromApi();
    if (apiData.length) return apiData;
    return delay([], 150);
  },
  getTrainingCourses: (): Promise<TrainingCourse[]> =>
    delay(trainingsData.courses as TrainingCourse[]),
  getTrainingSchedules: (): Promise<TrainingSchedule[]> =>
    delay(trainingsData.schedules as TrainingSchedule[]),
  getProjects: (): Promise<Project[]> => fetchProjectsFromApi(),
  getProjectGroups: async (): Promise<ProjectGroup[]> => {
    const projects = await fetchProjectsFromApi();
    return groupProjectsByCategory(projects);
  },
};
