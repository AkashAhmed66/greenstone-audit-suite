import { Link } from "@tanstack/react-router";
import { Mail, Phone, MapPin, Linkedin, Facebook, Twitter } from "lucide-react";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="relative bg-forest-deep text-cream/90 overflow-hidden">
      <div className="absolute inset-0 bg-noise opacity-40" />
      <div className="container-edge relative pt-20 pb-10">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="text-cream"><Logo tone="light" /></div>
            <p className="mt-6 max-w-md text-cream/70 text-pretty leading-relaxed">
              An independent assurance partner in the ESG domain — delivering audit, certification,
              sustainability reporting and capacity building across South & Southeast Asia.
            </p>
            <div className="mt-8 flex items-center gap-3">
              {[Linkedin, Facebook, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="h-10 w-10 rounded-full border border-cream/20 inline-flex items-center justify-center hover:bg-cream hover:text-forest-deep transition-colors"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-display text-lg mb-5 text-cream">Explore</h4>
            <ul className="space-y-3 text-sm text-cream/70">
              {[
                { to: "/about", label: "About NBM" },
                { to: "/services", label: "Our Services" },
                { to: "/trainings", label: "Trainings" },
                { to: "/certificate-check", label: "Certificate Check" },
                { to: "/sustainability", label: "Sustainability" },
                { to: "/contact", label: "Contact" },
              ].map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="hover:text-cream transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="font-display text-lg mb-5 text-cream">Get in touch</h4>
            <ul className="space-y-4 text-sm text-cream/70">
              <li className="flex gap-3">
                <MapPin className="h-5 w-5 shrink-0 text-leaf" />
                <span>Rose Garden, House 36, Road 13, Sector 11, Uttara Model Town, Dhaka-1230, Bangladesh</span>
              </li>
              <li className="flex gap-3">
                <Phone className="h-5 w-5 shrink-0 text-leaf" />
                <a href="tel:+8801716403090" className="hover:text-cream">+880 1716 403090</a>
              </li>
              <li className="flex gap-3">
                <Mail className="h-5 w-5 shrink-0 text-leaf" />
                <a href="mailto:info@nbm-intl.com" className="hover:text-cream">info@nbm-intl.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-cream/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-cream/50">
          <p>© {new Date().getFullYear()} NBM International Ltd. All rights reserved.</p>
          <p>Moving together to shape the world.</p>
        </div>
      </div>
    </footer>
  );
}
