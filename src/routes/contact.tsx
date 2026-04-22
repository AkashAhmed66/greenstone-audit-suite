import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2 } from "lucide-react";
import heroImg from "@/assets/hero-forest.jpg";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { SectionHeading } from "@/components/site/SectionHeading";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact NBM International — Talk to our ESG team" },
      {
        name: "description",
        content:
          "Reach NBM International in Dhaka, Bangladesh. Request a quote for audit, certification, sustainability reporting or training services.",
      },
      { property: "og:title", content: "Contact NBM International" },
      {
        property: "og:description",
        content:
          "Phone +880 1716 403090 · info@nbm-intl.com · Uttara Model Town, Dhaka, Bangladesh.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <>
      <section className="relative pt-40 pb-12 md:pt-48 md:pb-20 overflow-hidden">
        <img src={heroImg} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-deep/45 via-forest-deep/35 to-forest-deep/85" />
        <div className="absolute inset-0 bg-noise opacity-30" />
        <div className="container-edge relative max-w-5xl">
          <p className="text-xs uppercase tracking-[0.3em] text-leaf">Contact</p>
          <h1 className="mt-5 font-display text-5xl md:text-7xl text-cream leading-[1.02] text-balance">
            Let's talk about your <em className="not-italic italic text-leaf">next assurance step.</em>
          </h1>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-edge grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-8">
            <SectionHeading
              eyebrow="Reach us"
              title="Bangladesh Office"
            />
            {[
              { icon: MapPin, title: "Address", text: "Rose Garden, House 36, Road 13, Sector 11, Uttara Model Town, Dhaka-1230, Bangladesh" },
              { icon: Phone, title: "Phone", text: "+880 1716 403090", href: "tel:+8801716403090" },
              { icon: Mail, title: "Email", text: "info@nbm-intl.com", href: "mailto:info@nbm-intl.com" },
              { icon: Clock, title: "Hours", text: "Saturday – Thursday, 9:00 AM – 6:00 PM" },
            ].map((c) => (
              <div key={c.title} className="flex gap-4">
                <div className="h-12 w-12 shrink-0 rounded-full bg-forest-deep text-cream inline-flex items-center justify-center">
                  <c.icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.22em] text-clay">{c.title}</p>
                  {c.href ? (
                    <a href={c.href} className="mt-1 block font-display text-xl text-forest-deep hover:text-clay">{c.text}</a>
                  ) : (
                    <p className="mt-1 font-display text-xl text-forest-deep leading-snug">{c.text}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-cream shadow-elegant p-8 md:p-10 border border-border/60">
              {sent ? (
                <div className="py-12 text-center">
                  <div className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full bg-forest-deep/10 text-forest-deep">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="mt-6 font-display text-3xl text-forest-deep">Message sent</h3>
                  <p className="mt-3 text-foreground/70">Thank you. Our team will get back to you within one business day.</p>
                  <Button onClick={() => setSent(false)} variant="outline" className="mt-6 rounded-full">Send another</Button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSent(true);
                  }}
                  className="space-y-5"
                >
                  <h3 className="font-display text-3xl text-forest-deep">Request a quote</h3>
                  <p className="text-foreground/70 -mt-2">Tell us a little about your project. No commitment.</p>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <Label htmlFor="name">Full name</Label>
                      <Input id="name" required className="mt-2 h-11 bg-background" placeholder="Jane Doe" />
                    </div>
                    <div>
                      <Label htmlFor="company">Company</Label>
                      <Input id="company" className="mt-2 h-11 bg-background" placeholder="Acme Inc." />
                    </div>
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" required className="mt-2 h-11 bg-background" placeholder="jane@acme.com" />
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone</Label>
                      <Input id="phone" className="mt-2 h-11 bg-background" placeholder="+880 ..." />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="service">Service of interest</Label>
                    <select
                      id="service"
                      className="mt-2 h-11 w-full rounded-md border border-input bg-background px-3 text-sm"
                    >
                      <option>Audit & Verification</option>
                      <option>Management System Certification</option>
                      <option>Sustainability Reporting</option>
                      <option>Training & Capacity Building</option>
                      <option>Not sure yet</option>
                    </select>
                  </div>
                  <div>
                    <Label htmlFor="message">Message</Label>
                    <Textarea id="message" required rows={5} className="mt-2 bg-background" placeholder="Briefly describe your project..." />
                  </div>
                  <Button type="submit" size="lg" className="w-full rounded-full bg-forest-deep text-cream hover:bg-forest h-12">
                    Send message <Send className="ml-2 h-4 w-4" />
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
