import { Link } from "@tanstack/react-router";
import { ArrowRight, Download, Facebook, Linkedin, Twitter } from "lucide-react";
import { Logo } from "./Logo";

const downloadResources = [
  { label: "Minimum Wages_ RMG 2018", file: "Minimum Wages_ RMG_ 2018.pdf" },
  { label: "Minimum Wage_ BEPZA 2018", file: "Minimum Wage_ BEPZA_ 2018.pdf" },
  { label: "Minimum Wage_ Leather and Shoes 2020", file: "Minimum Wage_ Leather and Shoes Industry_ 2020.pdf" },
  { label: "Minimum wages_ Plastic Industry 2020", file: "Minimum wages_ Plastic Industry_ 2020.pdf" },
  { label: "Minimum Wages_Cotton Textile 2018", file: "Minimum Wages_Cotton Textile Industries_2018.pdf" },
  { label: "Bangladesh Labour Act 2006 (English)", file: "Bangladesh_Labour_Act_2006 (English).pdf" },
  { label: "Bangladesh Labour Act 2006 Bangla", file: "Bangladesh_Labour_Act_2006_Bangla.pdf" },
  { label: "Bangladesh Labour Act 2006 (Amendment 2018)", file: "Bangladesh_Labour_Act_2006 (Amendment 2018).pdf" },
  { label: "Bangladesh Labour Rules 2015 (Bangla)", file: "Bangladesh_Labour_Rules_2015 (Bangla).pdf" },
  { label: "Bangladesh Labour Rules 2015 (English)", file: "Bangladesh_Labour_Rules_2015 (English).pdf" },
  { label: "Bangladesh Labour Rules 2015 (Amendment 2022)", file: "Bangladesh_Labour_Rules_2015 (Amendment 2022).pdf" },
  { label: "Bangladesh EPZ Labor Act 2019 (Bangla)", file: "Bangladesh EPZ Labor Act 2019 (Bangla).pdf" },
  { label: "Bangladesh EPZ Labor Act 2019 (English)", file: "Bangladesh EPZ Labor Act 2019 (English).pdf" },
  { label: "Bangladesh EPZ Labour Rules 2022 (Bangla)", file: "Bangladesh EPZ Labour Rules 2022 (Bangla).pdf" },
  { label: "Bangladesh Environment Conservation Act 1995 Bangla", file: "Bangladesh_Environment_Conservation_Act_1995_Bangla.pdf" },
  { label: "Bangladesh Environment Conservation Act 1995 (English)", file: "Bangladesh Environment Conservation Act 1995 (English).pdf" },
  { label: "Bangladesh Environment Conservation Rules 1997 (Bangla)", file: "Bangladesh_Environment_Conservation _Rules_1997_(Bangla).pdf" },
  { label: "Bangladesh Environment Conservation Rules 1997 (English)", file: "Bangladesh Environment Conservation  Rules 1997 (English).pdf" },
  { label: "Bangladesh National Building Code (BNBC) 2020 (English)", file: "Bangladesh National Building Code (BNBC), 2020 (English).pdf" },
  { label: "Bangladesh sludge management 2016 (English)", file: "Bangladesh Standards and Guideline for sludge management 2016 (English).pdf" },
  { label: "Dangerious Waste Management Rules 2012 (Bangla)", file: "Dangerious Waste Management Rules 2012 (Bangla).pdf" },
  { label: "Medical Wastage Rules 2008", file: "Medical Wastage Rules 2008.pdf" },
  { label: "Sound Pollution Control Rules 2006 (Bangla)", file: "Sound Pollution Control Rules 2006 (Bangla).pdf" },
  { label: "The Acid Control Act 2002", file: "The Acid Control Act 2002.pdf" },
  { label: "The Constitution of Bangladesh", file: "The Constitution of the Peoples Republic of Bangladesh.pdf" },
  { label: "The Gas Cylinder Rules 1991 (Bangla)", file: "The Gas Cylinder Rules 1991 (Bangla).pdf" },
  { label: "The Petroleum Act 1934", file: "The Petroleum Act_ 1934.pdf" },
  { label: "The Petroleum Act 1937", file: "The Petroleum Act_ 1937.pdf" },
  { label: "SA8000 International Standard 2014 (Bangla)", file: "SA8000 International Standard 2014 (Bangla).pdf" },
  { label: "SA8000 International Standard 2014 (English)", file: "SA8000 International Standard 2014 (English).pdf" },
  { label: "ILO Convention C029 - Forced Labour Convention, 1930", file: "ILO Convenstion_ C029 - Forced Labour Convention, 1930 (No. 29).pdf" },
  { label: "ILO Convention C087 - Freedom of Association Convention, 1948", file: "ILO Convenstion_ C087 - Freedom of Association and Protection of the Right to Organise Convention, 1948 (No. 87).pdf" },
  { label: "ILO Convention C098 - Collective Bargaining Convention, 1949", file: "ILO Convenstion_ C098 - Right to Organise and Collective Bargaining Convention, 1949 (No. 98).pdf" },
  { label: "ILO Convention C100 - Equal Remuneration Convention, 1951", file: "ILO Convenstion_ C100 - Equal Remuneration Convention, 1951 (No. 100).pdf" },
  { label: "ILO Convention C105 - Abolition of Forced Labour Convention, 1957", file: "ILO Convenstion_ C105 - Abolition of Forced Labour Convention, 1957 (No. 105).pdf" },
  { label: "ILO Convention C111 - Discrimination Convention, 1958", file: "ILO Convenstion_ C111 - Discrimination (Employment and Occupation) Convention, 1958 (No. 111).pdf" },
  { label: "ILO Convention C182 - Worst Forms of Child Labour Convention, 1999", file: "ILO Convenstion_ C182 - Worst Forms of Child Labour Convention, 1999 (No. 182).pdf" },
];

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

const downloadBase = "https://portal.nbm-intl.com/assets/download";

function buildDownloadUrl(fileName: string) {
  return `${downloadBase}/${encodeURI(fileName)}`;
}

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
                  href={buildDownloadUrl(item.file)}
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
