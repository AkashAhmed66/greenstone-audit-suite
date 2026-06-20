import { Link } from "@tanstack/react-router";
import { ArrowRight, Download, Facebook, Linkedin, Twitter } from "lucide-react";
import { Logo } from "./Logo";

// Bundle every PDF in src/assets/download_area as a hashed, served asset URL.
const downloadModules = import.meta.glob("../../assets/download_area/*.pdf", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

const downloadResources = Object.entries(downloadModules)
  .map(([path, url]) => {
    const file = path.split("/").pop() ?? "document.pdf";
    const label = file
      .replace(/\.pdf$/i, "")
      .replace(/[_]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    return { label, file, url };
  })
  .sort((a, b) => a.label.localeCompare(b.label));

const usefulLinks = [
  { label: "Labor Ministry", href: "https://mole.gov.bd" },
  { label: "Factory Inspector", href: "http://www.dife.gov.bd" },
  { label: "BGMEA", href: "https://www.bgmea.com.bd" },
  { label: "BKMEA", href: "https://bkmea.com" },
  { label: "BEPZA", href: "https://www.bepza.gov.bd" },
  { label: "Department of Environment (DoE)", href: "http://www.doe.gov.bd" },
  { label: "Ministry of Environment, Forest and Climate Change", href: "https://moef.gov.bd/index.php" },
  { label: "Bangladesh Accreditation Board (BAB)", href: "http://www.bab.org.bd" },
  { label: "BSTI", href: "http://www.bsti.gov.bd" },
  { label: "World Health Organization (WHO)", href: "https://www.who.int/en" },
  { label: "European Environmental Agency", href: "https://www.eea.europa.eu" },
  { label: "EPA", href: "https://www.epa.gov" },
  { label: "ILO", href: "https://www.ilo.org/global/lang--en/index.htm" },
  { label: "LEED", href: "https://www.usgbc.org/leed" },
  { label: "SAC", href: "https://apparelcoalition.org" },
  { label: "National Board of Revenue (NBR)", href: "http://nbr.gov.bd" },
  { label: "Local Laws", href: "https://www.laborlawpartner.com/download.php" },
];

const legalLinks = [
  { to: "privacy-policy", label: "Privacy Policy" },
  { to: "terms-of-use", label: "Terms of Use" },
  { to: "statement-of-impartiality", label: "Statement Of Impartiality" },
];

const socialLinks = [
  { href: "https://www.linkedin.com/company/nbminternationalltd/?viewAsMember=true", icon: Linkedin, label: "LinkedIn" },
  { href: "https://www.facebook.com/nbminternationalltd", icon: Facebook, label: "Facebook" },
  { href: "https://twitter.com/nbminternationalltd", icon: Twitter, label: "Twitter" },
];

export function Footer() {
  return (
    <footer className="relative bg-forest-deep text-cream/90 overflow-hidden">
      <div className="absolute inset-0 bg-noise opacity-40" />
      <div className="container-edge relative pt-20 pb-10">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="text-cream"><Logo tone="light" /></div>
            <h4 className="mt-7 font-display text-lg text-cream">About us</h4>
            <p className="mt-4 max-w-md text-cream/70 text-pretty leading-relaxed">
              NBM INTERNATIONAL LTD. (NBM) is an independent Audit, Inspection and Certification Company in the ESG
              domain (Environment, Social and Governance). We deliver one stop services that consist of Audit,
              Training & Capacity Building, Advisory and ESG Reporting that drive positive impact.
            </p>
            <Link
              to="/about-ecotec"
              className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-leaf hover:text-cream transition-colors"
            >
              Read More <ArrowRight className="h-4 w-4" />
            </Link>

            <div className="mt-8 flex items-center gap-3">
              {socialLinks.map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="h-10 w-10 rounded-full border border-cream/20 inline-flex items-center justify-center hover:bg-cream hover:text-forest-deep transition-colors"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-display text-lg mb-5 text-cream">Download Area</h4>
            <div className="max-h-[22rem] overflow-y-auto pr-2 space-y-2 rounded-2xl border border-cream/10 bg-cream/5 p-4">
              {downloadResources.map((item) => (
                <a
                  key={item.file}
                  href={item.url}
                  download={item.file}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start gap-2 rounded-xl px-2 py-2 text-sm text-cream/75 hover:text-cream hover:bg-cream/10 transition-colors"
                >
                  <Download className="mt-0.5 h-4 w-4 shrink-0 text-leaf" />
                  <span>{item.label}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-display text-lg mb-5 text-cream">Useful Link</h4>
            <div className="max-h-[22rem] overflow-y-auto pr-2 space-y-2 rounded-2xl border border-cream/10 bg-cream/5 p-4">
              {usefulLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="block rounded-xl px-2 py-2 text-sm text-cream/75 hover:text-cream hover:bg-cream/10 transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-display text-lg mb-5 text-cream">Subscribe now</h4>
            <p className="text-sm text-cream/70 leading-relaxed">
              Subscribe our newsletter to get more update & join to NBM International Ltd.
            </p>
            <form className="mt-5 space-y-3">
              <input
                className="w-full rounded-full border border-cream/15 bg-cream/10 px-4 py-3 text-sm text-cream placeholder:text-cream/40 outline-none focus:border-cream/40"
                placeholder="Enter Your Email Address"
                type="email"
              />
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-cream px-4 py-3 text-sm font-medium text-forest-deep hover:bg-leaf transition-colors"
              >
                Subscribe <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-cream/10 flex flex-col gap-6 text-xs text-cream/50">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <p>© {new Date().getFullYear()} NBM International Ltd. All rights reserved.</p>
            <p>Moving together to shape the world.</p>
          </div>

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              {legalLinks.map((item) => (
                <Link key={item.to} to={`/${item.to}`} className="hover:text-cream transition-colors">
                  {item.label}
                </Link>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <span>Developed by</span>
              <a href="https://sourceexpert.net/" target="_blank" rel="noreferrer" className="text-cream hover:text-leaf transition-colors">
                <strong>SourceExpert</strong>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
