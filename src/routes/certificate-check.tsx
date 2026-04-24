import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { AlertCircle, ExternalLink, FileCheck2, Loader2, ShieldCheck } from "lucide-react";
import heroImg from "@/assets/hero-forest.jpg";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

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
  const [certificateType, setCertificateType] = useState("");
  const [certificateNumber, setCertificateNumber] = useState("");
  const [certificateUrl, setCertificateUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [notFound, setNotFound] = useState(false);
  const [searched, setSearched] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!certificateType || !certificateNumber.trim()) {
      setSearched(false);
      setCertificateUrl("");
      setNotFound(false);
      return;
    }

    const fileName = `${certificateType} ${certificateNumber.trim()}.pdf`;
    const rawUrl = `https://portal.nbm-intl.com/storage/certificates/${fileName}`;
    const url = encodeURI(rawUrl);

    setSearched(true);
    setLoading(true);
    setNotFound(false);
    setCertificateUrl("");

    try {
      const response = await fetch(url, { method: "HEAD" });
      if (response.ok) {
        setCertificateUrl(url);
      } else {
        setNotFound(true);
      }
    } catch {
      setNotFound(true);
    } finally {
      setLoading(false);
    }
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
            Select the certificate type and enter certificate number to load the official
            certificate document directly from the NBM portal.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container-edge max-w-3xl">
          <form
            onSubmit={submit}
            className="rounded-3xl bg-card border border-border/60 p-6 md:p-8 shadow-soft"
          >
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label htmlFor="certificateType" className="text-xs uppercase tracking-[0.3em] text-clay">
                  Certificate Type
                </label>
                <select
                  id="certificateType"
                  value={certificateType}
                  onChange={(e) => setCertificateType(e.target.value)}
                  className="mt-3 h-12 w-full rounded-md border border-input bg-cream px-3 text-base text-foreground outline-none ring-offset-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <option value="">Select Certificate Type</option>
                  <option value="ISO Certificate">ISO Certificate</option>
                  <option value="Training Certificate">Training Certificate</option>
                  <option value="C-TPAT Certificate">C-TPAT Certificate</option>
                </select>
              </div>

              <div>
                <label htmlFor="certificateNumber" className="text-xs uppercase tracking-[0.3em] text-clay">
                  Certificate Number
                </label>
                <Input
                  id="certificateNumber"
                  value={certificateNumber}
                  onChange={(e) => setCertificateNumber(e.target.value)}
                  placeholder="Enter certificate number"
                  className="mt-3 h-12 text-base bg-cream"
                />
              </div>
            </div>

            <div className="mt-4 flex flex-col sm:flex-row gap-3 sm:items-center">
              <Button
                type="submit"
                disabled={loading || !certificateType || !certificateNumber.trim()}
                className="h-12 px-6 rounded-md bg-forest-deep text-cream hover:bg-forest"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> Checking
                  </>
                ) : (
                  <>
                    <FileCheck2 className="h-4 w-4" /> Check Certificate
                  </>
                )}
              </Button>
            </div>
            <p className="mt-4 text-xs text-foreground/55">
              URL format: <span className="font-mono">https://portal.nbm-intl.com/storage/certificates/[Type] [Number].pdf</span>
            </p>
          </form>

          {searched && loading && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-8 rounded-3xl border border-border/60 bg-card p-8 text-center"
            >
              <Loader2 className="mx-auto h-8 w-8 animate-spin text-forest-deep" />
              <p className="mt-3 text-foreground/70">Checking certificate...</p>
            </motion.div>
          )}

          {searched && !loading && notFound && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-8 rounded-3xl border-2 border-destructive/40 bg-destructive/5 p-8 text-center"
            >
              <AlertCircle className="mx-auto h-10 w-10 text-destructive" />
              <h3 className="mt-4 font-display text-2xl text-forest-deep">Certificate not found</h3>
              <p className="mt-2 text-foreground/70">
                We could not find a certificate for the selected type and number.
              </p>
            </motion.div>
          )}

          {searched && !loading && !notFound && certificateUrl && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="mt-8"
            >
              <div className="rounded-3xl border border-border/60 bg-card p-4 md:p-6 shadow-soft">
                <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between mb-4">
                  <h3 className="font-display text-2xl text-forest-deep">Certificate Preview</h3>
                  <a
                    href={certificateUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-forest-deep underline underline-offset-4"
                  >
                    Open in new tab <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
                <iframe
                  title="Certificate Preview"
                  src={certificateUrl}
                  className="w-full h-[900px] rounded-xl border border-border/60 bg-background"
                />
              </div>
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
            This check form matches the legacy NBM flow and opens certificate files directly from
            the NBM certificate portal.
          </p>
        </div>
      </section>
    </>
  );
}
