import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { Search, ShieldCheck, AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import heroImg from "@/assets/hero-forest.jpg";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { api, type Certificate } from "@/lib/api";

export const Route = createFileRoute("/certificate-check")({
  head: () => ({
    meta: [
      { title: "Certificate Check — Verify NBM Certifications" },
      {
        name: "description",
        content:
          "Verify the authenticity of any NBM International certificate by entering the certificate ID.",
      },
      { property: "og:title", content: "Certificate Check | NBM International" },
      {
        property: "og:description",
        content: "Real-time certificate verification for ISO, SMETA, BSCI and other certifications issued by NBM.",
      },
    ],
  }),
  component: CertificateCheckPage,
});

function CertificateCheckPage() {
  const [id, setId] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Certificate | null>(null);
  const [searched, setSearched] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id.trim()) return;
    setLoading(true);
    setSearched(true);
    const data = await api.verifyCertificate(id);
    setResult(data);
    setLoading(false);
  };

  return (
    <>
      <section className="relative pt-40 pb-12 md:pt-48 md:pb-16 overflow-hidden">
        <img src={heroImg} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-deep/45 via-forest-deep/35 to-forest-deep/85" />
        <div className="absolute inset-0 bg-noise opacity-30" />
        <div className="container-edge relative max-w-4xl">
          <p className="text-xs uppercase tracking-[0.3em] text-leaf">Verify a certificate</p>
          <h1 className="mt-5 font-display text-5xl md:text-6xl text-cream leading-[1.05] text-balance">
            Certificate <em className="not-italic italic text-leaf">authenticity</em> check.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-cream/80 leading-relaxed">
            Enter the certificate ID printed on your NBM-issued certificate to verify its status,
            scope and validity in real time.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container-edge max-w-3xl">
          <form
            onSubmit={submit}
            className="rounded-3xl bg-card border border-border/60 p-6 md:p-8 shadow-soft"
          >
            <label htmlFor="certId" className="text-xs uppercase tracking-[0.3em] text-clay">
              Certificate ID
            </label>
            <div className="mt-3 flex flex-col sm:flex-row gap-3">
              <Input
                id="certId"
                value={id}
                onChange={(e) => setId(e.target.value)}
                placeholder="e.g. NBM-ISO9001-2024-0142"
                className="h-12 text-base bg-cream"
              />
              <Button
                type="submit"
                disabled={loading || !id.trim()}
                className="h-12 px-6 rounded-md bg-forest-deep text-cream hover:bg-forest"
              >
                {loading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <>
                    <Search className="h-4 w-4" /> Verify
                  </>
                )}
              </Button>
            </div>
            <p className="mt-4 text-xs text-foreground/55">
              Try sample IDs: <span className="font-mono">NBM-ISO9001-2024-0142</span>,{" "}
              <span className="font-mono">NBM-SMETA-2024-0455</span>,{" "}
              <span className="font-mono">NBM-BSCI-2023-0708</span>.
            </p>
          </form>

          {searched && !loading && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="mt-8"
            >
              {result ? <CertificateCard cert={result} /> : <NotFoundCard query={id} />}
            </motion.div>
          )}
        </div>
      </section>

      <section className="py-16 bg-sand/40">
        <div className="container-edge max-w-4xl text-center">
          <ShieldCheck className="mx-auto h-10 w-10 text-forest-deep" />
          <h2 className="mt-5 font-display text-3xl md:text-4xl text-forest-deep">
            Trusted, traceable, transparent.
          </h2>
          <p className="mt-4 text-foreground/70 leading-relaxed">
            Every certificate issued by NBM International carries a unique identifier that links to its
            original audit record. If a certificate cannot be verified here, please contact our office.
          </p>
        </div>
      </section>
    </>
  );
}

function CertificateCard({ cert }: { cert: Certificate }) {
  const isValid = cert.status === "Valid";
  return (
    <div
      className={`rounded-3xl border-2 overflow-hidden ${
        isValid ? "border-forest bg-cream" : "border-destructive/40 bg-destructive/5"
      }`}
    >
      <div
        className={`px-6 py-4 flex items-center gap-3 ${
          isValid ? "bg-forest-deep text-cream" : "bg-destructive text-destructive-foreground"
        }`}
      >
        {isValid ? <CheckCircle2 className="h-6 w-6" /> : <AlertCircle className="h-6 w-6" />}
        <div>
          <p className="text-xs uppercase tracking-[0.25em] opacity-80">Status</p>
          <p className="font-display text-xl">{cert.status}</p>
        </div>
      </div>
      <dl className="grid gap-x-8 gap-y-5 p-6 md:p-8 sm:grid-cols-2">
        <Field label="Certificate ID" value={<span className="font-mono">{cert.id}</span>} />
        <Field label="Holder" value={cert.holder} />
        <Field label="Standard" value={cert.standard} className="sm:col-span-2" />
        <Field label="Scope" value={cert.scope} className="sm:col-span-2" />
        <Field label="Issued On" value={formatDate(cert.issuedOn)} />
        <Field label="Expires On" value={formatDate(cert.expiresOn)} />
        <Field label="Country" value={cert.country} />
      </dl>
    </div>
  );
}

function Field({ label, value, className }: { label: string; value: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <dt className="text-xs uppercase tracking-[0.25em] text-foreground/55">{label}</dt>
      <dd className="mt-1.5 text-foreground">{value}</dd>
    </div>
  );
}

function NotFoundCard({ query }: { query: string }) {
  return (
    <div className="rounded-3xl border-2 border-destructive/40 bg-destructive/5 p-8 text-center">
      <AlertCircle className="mx-auto h-10 w-10 text-destructive" />
      <h3 className="mt-4 font-display text-2xl text-forest-deep">No certificate found</h3>
      <p className="mt-2 text-foreground/70">
        We could not find a certificate matching{" "}
        <span className="font-mono text-forest-deep">"{query}"</span>. Please double-check the ID and try again.
      </p>
    </div>
  );
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}
