import { Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Menu, X, Phone, ChevronDown, ChevronRight } from "lucide-react";
import { Logo } from "./Logo";
import { Button } from "@/components/ui/button";
import { api, type ServiceCategory, type ProjectGroup } from "@/lib/api";

type DropdownItem = { to: string; label: string; description?: string };
type NavLink = { to: string; label: string; children?: DropdownItem[] };

type ServiceNavItem = {
  category: ServiceCategory;
  items: ServiceCategory["items"];
};

const sectors = [
  { slug: "consumer-goods-and-retail", label: "Consumer Goods & Retail", description: "Build consumer trust through compliance and supply chain transparency." },
  { slug: "food-and-beverage", label: "Food and Beverage", description: "Fresh thinking to turn risk into advantage." },
  { slug: "financial-professional-services", label: "Financial & Professional Services", description: "Managing complex financial and regulatory challenges." },
  { slug: "energy-renewables", label: "Energy and Renewables", description: "Manage risk and unlock opportunities in clean energy transition." },
  { slug: "transportation-mobility", label: "Transportation and Mobility", description: "Strengthening logistics and operational excellence." },
  { slug: "technology-telecommunications", label: "Technology and Telecommunications", description: "Building resilience in rapidly evolving sectors." },
  { slug: "construction-engineering", label: "Construction and Engineering", description: "Helping companies build safely and sustainably." },
  { slug: "healthcare-medical", label: "Healthcare and Medical", description: "Stringent requirements need an experienced partner." },
  { slug: "marine-shipping", label: "Marine and Shipping", description: "Supporting safe and compliant maritime operations." },
];

const navLinks: NavLink[] = [
  { to: "/", label: "Home" },
  {
    to: "/about",
    label: "About",
    children: [
      { to: "/about", label: "About NBM", description: "NBM overview, mission, vision and service scope." },
      { to: "/quality-and-integrity", label: "Quality & Integrity", description: "Ethics, impartiality and reporting commitments." },
      { to: "/who-we-work-with", label: "Who We Work With", description: "How we collaborate across the value chain." },
    ],
  },
  {
    to: "/sectors",
    label: "Sectors",
    children: sectors.map(s => ({ to: `/sectors/${s.slug}`, label: s.label, description: s.description })),
  },
  {
    to: "/services",
    label: "Services",
    children: [
      { to: "/services/assessment-and-certification", label: "Assessment and Certification" },
      { to: "/services/advisory", label: "Advisory" },
      { to: "/services/sustainability-report-and-sbti", label: "Sustainability Report & SBTi" },
      { to: "/services/environmental-solution", label: "Environmental Solution" },
      { to: "/services/training-and-capacity-building", label: "Training & Capacity Building" },
      { to: "/services/finance-tax-and-corporate-services", label: "Finance, Tax & Corporate Services" },
      { to: "/services/it-and-software-service", label: "IT & Software Service" },
    ],
  },
  { to: "/projects", label: "Projects" },
  { to: "/certificate-check", label: "Certificate Check" },
  { to: "/sustainability", label: "Sustainability" },
  { to: "/contact", label: "Contact" },
];

const logServiceFlow = (_event: string, _payload?: unknown) => {};

export function Header() {
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [serviceNav, setServiceNav] = useState<ServiceNavItem[]>([]);
  const [hoveredServiceSlug, setHoveredServiceSlug] = useState<string | null>(null);
  const [projectNav, setProjectNav] = useState<ProjectGroup[]>([]);
  const [hoveredProjectSlug, setHoveredProjectSlug] = useState<string | null>(null);
  const closeTimer = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    let mounted = true;
    api.getServiceCategories().then((categories) => {
      if (!mounted) return;
      logServiceFlow("nav.services.categories-loaded", { categoryCount: categories.length });
      setServiceNav(categories.map((category) => ({ category, items: category.items })));
    });
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (openDropdown === "Services" && serviceNav.length > 0 && !hoveredServiceSlug) {
      setHoveredServiceSlug(serviceNav[0].category.slug);
    }
  }, [hoveredServiceSlug, openDropdown, serviceNav]);

  useEffect(() => {
    let mounted = true;
    api.getProjectGroups().then((groups) => {
      if (!mounted) return;
      setProjectNav(groups);
    });
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (openDropdown === "Projects" && projectNav.length > 0 && !hoveredProjectSlug) {
      setHoveredProjectSlug(projectNav[0].slug);
    }
  }, [hoveredProjectSlug, openDropdown, projectNav]);

  const handleEnter = (label: string) => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setOpenDropdown(label);
  };
  const handleLeave = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpenDropdown(null), 120);
  };

  const desktopNavColor = scrolled
    ? "text-foreground/80 hover:text-foreground"
    : "text-white/90 hover:text-white";
  const desktopNavActive = scrolled ? "text-foreground" : "text-white";
  const desktopPhoneColor = scrolled
    ? "text-foreground/70 hover:text-foreground"
    : "text-white/85 hover:text-white";

  const hoveredService = serviceNav.find((entry) => entry.category.slug === hoveredServiceSlug) ?? serviceNav[0];
  const hoveredProject = projectNav.find((group) => group.slug === hoveredProjectSlug) ?? projectNav[0];

  const extractPayloadData = (payload: unknown): unknown => {
    if (!payload || typeof payload !== "object") return null;
    const record = payload as Record<string, unknown>;
    return record.data ?? record.result ?? null;
  };

  const handleSubServiceClick = async (
    source: "desktop-mega-menu" | "mobile-menu",
    categorySlug: string,
    serviceSlug: string,
    serviceId: string | undefined,
    closeMenu: () => void,
  ) => {
    logServiceFlow("nav.services.sub-service-click.akash", {
      source,
      categorySlug,
      serviceSlug,
      serviceId,
    });

    if (serviceId) {
      const payload = await api.getServiceDetailRaw(serviceId);
      const data = extractPayloadData(payload);
      logServiceFlow("nav.services.sub-service-click.akash.api-response", {
        source,
        serviceId,
        endpoint: "https://portal.nbm-intl.com/api/service-details/:id",
        payload,
      });
      logServiceFlow("nav.services.sub-service-click.akash.api-data", {
        source,
        serviceId,
        data,
      });

      if (payload) {
        api.seedServiceDetailFromRaw(payload);
      }
    }

    closeMenu();
    await navigate({
      to: `/services/${categorySlug}/${serviceSlug}`,
      search: {
        serviceId,
      },
    });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-cream/90 backdrop-blur-md border-b border-border/60" : "bg-transparent"
      }`}
    >
      <div className="container-edge flex h-20 items-center justify-between gap-4">
        <Logo tone={scrolled ? "dark" : "light"} />

        <nav className="hidden lg:flex items-center gap-0.5">
          {navLinks.map((link) => {
            const hasChildren =
              !!link.children?.length ||
              (link.label === "Services" && serviceNav.length > 0) ||
              (link.label === "Projects" && projectNav.length > 0);
            return (
              <div
                key={link.label}
                className="relative"
                onMouseEnter={() => hasChildren && handleEnter(link.label)}
                onMouseLeave={() => hasChildren && handleLeave()}
              >
                <Link
                  to={link.to}
                  className={`inline-flex items-center gap-1 px-3 py-2 text-sm font-medium transition-colors ${desktopNavColor}`}
                  activeProps={{ className: desktopNavActive }}
                  activeOptions={{ exact: link.to === "/" }}
                >
                  {link.label}
                  {hasChildren && <ChevronDown className="h-3.5 w-3.5 opacity-60" />}
                </Link>
                {hasChildren && openDropdown === link.label && link.label !== "Services" && link.label !== "Sectors" && link.label !== "Projects" && (
                  <div className="absolute left-0 top-full pt-3 z-50">
                    <div className="min-w-[280px] rounded-xl border border-border/60 bg-cream shadow-elegant overflow-hidden">
                      <ul className="py-2">
                        {link.children!.map((c) => (
                          <li key={c.to}>
                            <Link
                              to={c.to}
                              className="block px-4 py-3 hover:bg-sand/50 transition-colors group"
                              onClick={() => setOpenDropdown(null)}
                            >
                              <p className="text-sm font-medium text-forest-deep group-hover:text-clay transition-colors">
                                {c.label}
                              </p>
                              {c.description && (
                                <p className="mt-0.5 text-xs text-foreground/60 leading-snug">
                                  {c.description}
                                </p>
                              )}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
                {link.label === "Sectors" && openDropdown === link.label && link.children && link.children.length > 0 && (
                  <div className="absolute left-0 top-full pt-3 z-50">
                    <div className="w-[420px] max-w-[calc(100vw-2rem)] max-h-[560px] rounded-2xl border border-border/60 bg-cream shadow-elegant overflow-hidden flex flex-col">
                      <ul className="py-2 overflow-y-auto flex-1">
                        {link.children!.map((c) => (
                          <li key={c.to}>
                            <Link
                              to={c.to}
                              className="block px-4 py-3 hover:bg-sand/50 transition-colors group border-b border-border/30 last:border-0"
                              onClick={() => setOpenDropdown(null)}
                            >
                              <p className="text-sm font-medium text-forest-deep group-hover:text-clay transition-colors">
                                {c.label}
                              </p>
                              {c.description && (
                                <p className="mt-0.5 text-xs text-foreground/60 leading-snug">
                                  {c.description}
                                </p>
                              )}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
                {link.label === "Services" && openDropdown === link.label && serviceNav.length > 0 && (
                  <div className="absolute left-0 top-full pt-3 z-50">
                    <div className="w-[860px] max-w-[calc(100vw-2rem)] h-[560px] rounded-2xl border border-border/60 bg-cream shadow-elegant overflow-hidden">
                      <div className="grid h-full grid-cols-12 gap-0">
                        <div className="col-span-4 h-full border-r border-border/60 p-5 bg-sand/20 overflow-y-auto">
                          <p className="text-xs uppercase tracking-[0.28em] text-clay">Services</p>
                          <ul className="mt-4 space-y-2">
                            {serviceNav.map(({ category }) => {
                              const isActive = hoveredServiceSlug === category.slug || (!hoveredServiceSlug && serviceNav[0]?.category.slug === category.slug);
                              return (
                                <li key={category.slug}>
                                  <button
                                    type="button"
                                    onMouseEnter={() => setHoveredServiceSlug(category.slug)}
                                    onFocus={() => setHoveredServiceSlug(category.slug)}
                                    onClick={() => setHoveredServiceSlug(category.slug)}
                                    className={`flex w-full items-center justify-between rounded-xl px-3 py-3 text-left transition-colors ${
                                      isActive ? "bg-forest-deep/6 text-forest-deep" : "hover:bg-forest-deep/5"
                                    }`}
                                  >
                                    <span className="text-sm font-medium">{category.title}</span>
                                    <ChevronRight className="h-4 w-4 text-clay" />
                                  </button>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                        <div className="col-span-8 h-full p-5 overflow-y-auto">
                          {hoveredService ? (
                            <>
                              <div className="flex items-start justify-between gap-4">
                                <div>
                                  <p className="text-xs uppercase tracking-[0.28em] text-clay">Sub Services</p>
                                  <h3 className="mt-2 font-display text-2xl text-forest-deep">{hoveredService.category.title}</h3>
                                  <p className="mt-2 text-sm text-foreground/65 leading-relaxed max-w-xl">
                                    {hoveredService.category.tagline}
                                  </p>
                                </div>
                                <Link
                                  to={`/services/${hoveredService.category.slug}`}
                                  className="text-sm font-medium text-forest-deep hover:text-clay"
                                  onClick={() => {
                                    logServiceFlow("nav.services.category-click", {
                                      source: "desktop-mega-menu",
                                      categorySlug: hoveredService.category.slug,
                                      categoryId: hoveredService.category.id,
                                    });
                                    setOpenDropdown(null);
                                  }}
                                >
                                  View page
                                </Link>
                              </div>
                              <div className="mt-5 grid grid-cols-1 gap-2">
                                {hoveredService.items.map((item) => (
                                  <Link
                                    key={item.slug}
                                    to={`/services/${hoveredService.category.slug}/${item.slug}`}
                                    search={{ serviceId: item.id }}
                                    className="group flex items-start justify-between rounded-2xl border border-border/60 bg-card px-4 py-3 hover:border-clay/50 hover:bg-sand/30 transition-colors"
                                    onClick={(event) => {
                                      event.preventDefault();
                                      void handleSubServiceClick(
                                        "desktop-mega-menu",
                                        hoveredService.category.slug,
                                        item.slug,
                                        item.id,
                                        () => setOpenDropdown(null),
                                      );
                                    }}
                                  >
                                    <div>
                                      <p className="font-medium text-forest-deep group-hover:text-clay transition-colors">{item.name}</p>
                                      <p className="mt-1 text-xs text-foreground/60 leading-snug">{item.summary}</p>
                                    </div>
                                    <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-clay opacity-70" />
                                  </Link>
                                ))}
                              </div>
                            </>
                          ) : (
                            <div className="flex h-full min-h-[240px] items-center justify-center rounded-2xl border border-dashed border-border/70 bg-sand/20 text-sm text-foreground/60">
                              Hover a service to see its items.
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                {link.label === "Projects" && openDropdown === link.label && projectNav.length > 0 && (
                  <div className="absolute left-0 top-full pt-3 z-50">
                    <div className="w-[860px] max-w-[calc(100vw-2rem)] h-[560px] rounded-2xl border border-border/60 bg-cream shadow-elegant overflow-hidden">
                      <div className="grid h-full grid-cols-12 gap-0">
                        <div className="col-span-4 h-full border-r border-border/60 p-5 bg-sand/20 overflow-y-auto">
                          <p className="text-xs uppercase tracking-[0.28em] text-clay">Projects</p>
                          <ul className="mt-4 space-y-2">
                            {projectNav.map((group) => {
                              const isActive = hoveredProjectSlug === group.slug || (!hoveredProjectSlug && projectNav[0]?.slug === group.slug);
                              return (
                                <li key={group.slug}>
                                  <button
                                    type="button"
                                    onMouseEnter={() => setHoveredProjectSlug(group.slug)}
                                    onFocus={() => setHoveredProjectSlug(group.slug)}
                                    onClick={() => setHoveredProjectSlug(group.slug)}
                                    className={`flex w-full items-center justify-between rounded-xl px-3 py-3 text-left transition-colors ${
                                      isActive ? "bg-forest-deep/6 text-forest-deep" : "hover:bg-forest-deep/5"
                                    }`}
                                  >
                                    <span className="text-sm font-medium">{group.title}</span>
                                    <ChevronRight className="h-4 w-4 text-clay" />
                                  </button>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                        <div className="col-span-8 h-full p-5 overflow-y-auto">
                          {hoveredProject ? (
                            <>
                              <div className="flex items-start justify-between gap-4">
                                <div>
                                  <p className="text-xs uppercase tracking-[0.28em] text-clay">Projects</p>
                                  <h3 className="mt-2 font-display text-2xl text-forest-deep">{hoveredProject.title}</h3>
                                  <p className="mt-2 text-sm text-foreground/65 leading-relaxed max-w-xl">
                                    {hoveredProject.serviceTypeTitle}
                                  </p>
                                </div>
                                <Link
                                  to={`/projects`}
                                  search={{ service: hoveredProject.slug }}
                                  className="text-sm font-medium text-forest-deep hover:text-clay"
                                  onClick={() => setOpenDropdown(null)}
                                >
                                  View page
                                </Link>
                              </div>
                              <div className="mt-5 grid grid-cols-1 gap-2">
                                {hoveredProject.projects.map((project) => (
                                  <Link
                                    key={project.id}
                                    to={`/projects/${project.slug}`}
                                    search={{ projectId: project.id }}
                                    className="group flex items-start justify-between rounded-2xl border border-border/60 bg-card px-4 py-3 hover:border-clay/50 hover:bg-sand/30 transition-colors"
                                    onClick={() => setOpenDropdown(null)}
                                  >
                                    <div>
                                      <p className="font-medium text-forest-deep group-hover:text-clay transition-colors">{project.title}</p>
                                      <p className="mt-1 text-xs text-foreground/60 leading-snug">{project.summary}</p>
                                    </div>
                                    <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-clay opacity-70" />
                                  </Link>
                                ))}
                              </div>
                            </>
                          ) : (
                            <div className="flex h-full min-h-[240px] items-center justify-center rounded-2xl border border-dashed border-border/70 bg-sand/20 text-sm text-foreground/60">
                              Hover a service to see its items.
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <a
            href="tel:+8801716403090"
            className={`flex items-center gap-2 text-sm transition-colors ${desktopPhoneColor}`}
          >
            <Phone className="h-4 w-4" />
            <span className="hidden xl:inline">+880 1716 403090</span>
          </a>
          <Button asChild size="sm" className="rounded-full bg-forest-deep hover:bg-forest text-cream px-5">
            <Link to="/brochure">Brochure</Link>
          </Button>
        </div>

        <button
          className="lg:hidden p-2 -mr-2 text-foreground"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-cream border-t border-border/60 max-h-[calc(100vh-5rem)] overflow-y-auto">
          <nav className="container-edge py-4 flex flex-col">
            {navLinks.map((link) => {
              const hasChildren =
                !!link.children?.length ||
                (link.label === "Services" && serviceNav.length > 0) ||
                (link.label === "Projects" && projectNav.length > 0);
              const isExpanded = mobileExpanded === link.label;
              return (
                <div key={link.label} className="border-b border-border/50 last:border-0">
                  <div className="flex items-center justify-between">
                    <Link
                      to={link.to}
                      onClick={() => setOpen(false)}
                      className="flex-1 py-3 text-base font-medium text-foreground"
                    >
                      {link.label}
                    </Link>
                    {hasChildren && (
                      <button
                        onClick={() => setMobileExpanded(isExpanded ? null : link.label)}
                        aria-label={`Toggle ${link.label}`}
                        className="p-2 text-foreground/60"
                      >
                        <ChevronDown className={`h-4 w-4 transition-transform ${isExpanded ? "rotate-180" : ""}`} />
                      </button>
                    )}
                  </div>
                  {link.label !== "Services" && link.label !== "Projects" && hasChildren && isExpanded && (
                    <ul className="pb-3 pl-4 space-y-1">
                      {link.children!.map((c) => (
                        <li key={c.to}>
                          <Link
                            to={c.to}
                            onClick={() => setOpen(false)}
                            className="block py-2 text-sm text-foreground/75 hover:text-forest-deep"
                          >
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                  {link.label === "Services" && hasChildren && isExpanded && (
                    <div className="pb-3 pl-4 pr-2 space-y-3">
                      {serviceNav.map(({ category, items }) => (
                        <div key={category.slug} className="rounded-2xl border border-border/60 bg-sand/20 p-4">
                          <Link
                            to={`/services/${category.slug}`}
                            onClick={() => {
                              logServiceFlow("nav.services.category-click", {
                                source: "mobile-menu",
                                categorySlug: category.slug,
                                categoryId: category.id,
                              });
                              setOpen(false);
                            }}
                            className="font-display text-lg text-forest-deep"
                          >
                            {category.title}
                          </Link>
                          <ul className="mt-3 space-y-1">
                            {items.map((item) => (
                              <li key={item.slug}>
                                <Link
                                  to={`/services/${category.slug}/${item.slug}`}
                                  search={{ serviceId: item.id }}
                                  onClick={(event) => {
                                    event.preventDefault();
                                    void handleSubServiceClick(
                                      "mobile-menu",
                                      category.slug,
                                      item.slug,
                                      item.id,
                                      () => setOpen(false),
                                    );
                                  }}
                                  className="block py-1 text-sm text-foreground/75 hover:text-forest-deep"
                                >
                                  {item.name}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}
                  {link.label === "Projects" && hasChildren && isExpanded && (
                    <div className="pb-3 pl-4 pr-2 space-y-3">
                      {projectNav.map((group) => (
                        <div key={group.slug} className="rounded-2xl border border-border/60 bg-sand/20 p-4">
                          <Link
                            to={`/projects`}
                            search={{ service: group.slug }}
                            onClick={() => setOpen(false)}
                            className="font-display text-lg text-forest-deep"
                          >
                            {group.title}
                          </Link>
                          <ul className="mt-3 space-y-1">
                            {group.projects.map((project) => (
                              <li key={project.id}>
                                <Link
                                  to={`/projects/${project.slug}`}
                                  search={{ projectId: project.id }}
                                  onClick={() => setOpen(false)}
                                  className="block py-1 text-sm text-foreground/75 hover:text-forest-deep"
                                >
                                  {project.title}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
            <Button asChild className="mt-4 rounded-full bg-forest-deep text-cream">
              <Link to="/brochure" onClick={() => setOpen(false)}>Brochure</Link>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
