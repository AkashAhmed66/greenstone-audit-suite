import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import { Logo } from "./Logo";
import { Button } from "@/components/ui/button";

type DropdownItem = { to: string; label: string; description?: string };
type NavLink = { to: string; label: string; children?: DropdownItem[] };

const navLinks: NavLink[] = [
  { to: "/", label: "Home" },
  {
    to: "/about",
    label: "About",
    children: [
      { to: "/about", label: "NBM International Ltd.", description: "Who we are and what we stand for." },
      { to: "/about/quality-and-integrity", label: "Quality & Integrity", description: "Our commitment to impartial assurance." },
      { to: "/about/who-we-work-with", label: "Who We Work With", description: "Brands, retailers and supply-chain partners." },
    ],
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
  {
    to: "/trainings",
    label: "Trainings",
    children: [
      { to: "/trainings", label: "Trainings", description: "Our full course catalogue." },
      { to: "/trainings/schedules", label: "Training Schedules", description: "Upcoming public sessions." },
    ],
  },
  { to: "/certificate-check", label: "Certificate Check" },
  { to: "/sustainability", label: "Sustainability" },
  { to: "/contact", label: "Contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const closeTimer = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
            const hasChildren = !!link.children?.length;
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
                {hasChildren && openDropdown === link.label && (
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
            <Link to="/contact">Get a Quote</Link>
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
              const hasChildren = !!link.children?.length;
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
                  {hasChildren && isExpanded && (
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
                </div>
              );
            })}
            <Button asChild className="mt-4 rounded-full bg-forest-deep text-cream">
              <Link to="/contact" onClick={() => setOpen(false)}>Get a Quote</Link>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
