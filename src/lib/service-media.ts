import serviceAuditImg from "@/assets/service-audit.jpg";
import serviceCertificationImg from "@/assets/service-certification.jpg";
import serviceReportingImg from "@/assets/service-reporting.jpg";
import serviceTrainingImg from "@/assets/service-training.jpg";

export type ServiceVisual = {
  image: string;
  eyebrow: string;
};

const SERVICE_VISUALS: Record<string, ServiceVisual> = {
  "assessment-and-certification": {
    image: serviceCertificationImg,
    eyebrow: "Audit and certification",
  },
  advisory: {
    image: serviceAuditImg,
    eyebrow: "Advisory services",
  },
  "sustainability-report-and-sbti": {
    image: serviceReportingImg,
    eyebrow: "Reporting and climate",
  },
  "environmental-solution": {
    image: serviceAuditImg,
    eyebrow: "Environmental solutions",
  },
  "training-and-capacity-building": {
    image: serviceTrainingImg,
    eyebrow: "Training and capacity",
  },
  "finance-tax-and-corporate-services": {
    image: serviceCertificationImg,
    eyebrow: "Finance and corporate",
  },
  "it-and-software-service": {
    image: serviceReportingImg,
    eyebrow: "Digital services",
  },
};

export const getServiceVisual = (slug: string): ServiceVisual => {
  return SERVICE_VISUALS[slug] ?? {
    image: serviceAuditImg,
    eyebrow: "Service detail",
  };
};