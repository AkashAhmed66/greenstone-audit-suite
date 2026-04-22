import auditImg from "@/assets/service-audit.jpg";
import certImg from "@/assets/service-certification.jpg";
import reportImg from "@/assets/service-reporting.jpg";
import trainingImg from "@/assets/service-training.jpg";

export type Service = {
  slug: string;
  title: string;
  short: string;
  description: string;
  image: string;
  features: string[];
};

export const services: Service[] = [
  {
    slug: "audit-and-verification",
    title: "Audit & Verification",
    short:
      "Independent compliance audits across social, environmental, technical and security domains.",
    description:
      "NBM helps organizations stay in compliance with frequently changing global and local laws. Our certified auditors deliver rigorous, transparent assessments — from second-party social audits to environmental and security verifications — that brands and supply-chain partners trust.",
    image: auditImg,
    features: [
      "Social Compliance (SMETA, BSCI, SLCP)",
      "Environmental & Chemical Audits",
      "Technical & Quality Verification",
      "Security & C-TPAT Audits",
    ],
  },
  {
    slug: "management-system-certification",
    title: "Management System Certification",
    short:
      "ISO certification programs that elevate process quality, safety and environmental performance.",
    description:
      "We assess and certify management systems against international standards — giving your organisation a credible, externally verified seal of conformance. From quality to occupational health and information security, our certifications open doors and reduce risk.",
    image: certImg,
    features: [
      "ISO 9001 — Quality Management",
      "ISO 14001 — Environmental Management",
      "ISO 45001 — Occupational H&S",
      "ISO 27001 — Information Security",
    ],
  },
  {
    slug: "sustainability-reporting",
    title: "Sustainability Reporting",
    short:
      "GRI, SASB and ESG-aligned reporting that turns disclosure into competitive advantage.",
    description:
      "We help companies measure, document and disclose ESG performance against globally recognized frameworks. Our reports are clear, materiality-led and ready for investor, regulator and customer scrutiny.",
    image: reportImg,
    features: [
      "GRI Standards Reporting",
      "Carbon & GHG Inventories",
      "Materiality Assessments",
      "Investor-grade ESG Disclosure",
    ],
  },
  {
    slug: "training-and-capacity-building",
    title: "Training & Capacity Building",
    short:
      "Practical learning programs that have trained 18,000+ workers across 400+ factories.",
    description:
      "From shop-floor workers to senior leadership, our trainers deliver workshops on labour rights, health & safety, environmental practice and management systems — embedding sustainability into daily operations.",
    image: trainingImg,
    features: [
      "Lead Auditor Courses",
      "Worker Awareness Programs",
      "Sustainability Leadership",
      "Custom In-house Training",
    ],
  },
];
