export interface Sector {
  slug: string;
  name: string;
  title: string;
  subtitle: string;
  image: string;
  description: string;
  keyPoints: string[];
  challenges: string[];
  solutions: string[];
  cta: string;
}

export const sectors: Record<string, Sector> = {
  "consumer-goods-and-retail": {
    slug: "consumer-goods-and-retail",
    name: "Consumer Goods & Retail",
    title: "Consumer Goods and Retail",
    subtitle: "Build consumer trust through compliance, supply chain transparency and proactive risk management",
    image: "/sector_picture/Consumer goods and retail.jpg",
    description: "Human rights, environmental issues, traceability and increasing consumer expectations are all major concerns across complex, multinational supply chains. Consumer goods manufacturers and retailers must ensure they meet the highest standards and are delivering exactly what is expected of them.",
    keyPoints: [
      "Work with world's largest retail and hospitality brands",
      "Comprehensive supply chain transparency solutions",
      "Proactive risk management strategies",
      "Human rights and environmental compliance",
      "Consumer expectation alignment"
    ],
    challenges: [
      "Complex, multinational supply chains requiring oversight",
      "Human rights and environmental compliance across borders",
      "Maintaining product traceability and authenticity",
      "Meeting evolving consumer expectations",
      "Managing reputational risks"
    ],
    solutions: [
      "End-to-end supply chain audits and verification",
      "Compliance framework development and implementation",
      "Third-party certification and accreditation",
      "Risk assessment and mitigation strategies",
      "Sustainability reporting and ESG integration"
    ],
    cta: "Partner with us to build supply chain resilience"
  },
  "food-and-beverage": {
    slug: "food-and-beverage",
    name: "Food and Beverage",
    title: "Food and Beverage",
    subtitle: "Fresh thinking today that turns risk into advantage tomorrow",
    image: "/sector_picture/Food and Beverage.jpg",
    description: "With more than a decade of sector expertise, NBM is the trusted global risk management partner to the food and beverage sector. We deliver innovative solutions across the full value chain – from farms and manufacturers to retailers and restaurant brands.",
    keyPoints: [
      "Full value chain risk management expertise",
      "Data-driven food safety solutions",
      "Responsible sourcing verification",
      "Environmental performance optimization",
      "Cybersecurity integration for digital systems"
    ],
    challenges: [
      "Food safety and product integrity assurance",
      "Traceability from farm to consumer",
      "Responsible sourcing compliance",
      "Environmental sustainability requirements",
      "Cybersecurity and data protection"
    ],
    solutions: [
      "Food safety management systems",
      "Supply chain traceability platforms",
      "Responsible sourcing certifications",
      "Environmental impact assessments",
      "Integrated cybersecurity solutions",
      "Risk identification and mitigation"
    ],
    cta: "Transform food and beverage risk into competitive advantage"
  },
  "financial-professional-services": {
    slug: "financial-professional-services",
    name: "Financial & Professional Services",
    title: "Financial and Professional Services",
    subtitle: "Partnering with you to manage complex financial and regulatory challenges",
    image: "/sector_picture/Financial and Professional Services.jpg",
    description: "In the new era of risk management, businesses face a rapidly changing world. We work with the world's largest financial and professional services organisations to design and deliver integrated solutions.",
    keyPoints: [
      "Sector-specific compliance expertise",
      "Customer data protection solutions",
      "Tailored cybersecurity frameworks",
      "ESG portfolio management",
      "Regulatory risk assessment"
    ],
    challenges: [
      "Complex and evolving regulatory landscape",
      "Customer data security and privacy",
      "Operational resilience requirements",
      "ESG strategy implementation",
      "Technology risk management"
    ],
    solutions: [
      "Regulatory compliance frameworks",
      "Cybersecurity risk assessments",
      "Data protection compliance",
      "ESG integration and reporting",
      "Operational resilience audits",
      "Investment portfolio ESG analysis"
    ],
    cta: "Address financial and regulatory risks with confidence"
  },
  "energy-renewables": {
    slug: "energy-renewables",
    name: "Energy and Renewables",
    title: "Energy and Renewables",
    subtitle: "Manage risk and unlock opportunities throughout your transition to cleaner energy",
    image: "/sector_picture/Energy and Renewables.jpg",
    description: "In a rapidly changing risk landscape, there is one constant – the need to ensure the safety, operational efficiency and regulatory compliance of sites and assets. From traditional energy sources to wind, solar, nuclear and hydrogen, our portfolio of services is delivered by true industry experts.",
    keyPoints: [
      "Traditional and renewable energy expertise",
      "Site safety and operational compliance",
      "Asset efficiency optimization",
      "Clean energy transition support",
      "Regulatory framework alignment"
    ],
    challenges: [
      "Safety and environmental compliance",
      "Operational efficiency across diverse technologies",
      "Transition to renewable sources",
      "Asset integrity management",
      "Stakeholder confidence building"
    ],
    solutions: [
      "Safety management system audits",
      "Operational compliance assessments",
      "Energy efficiency optimization",
      "Renewable energy transition planning",
      "Environmental impact assessments",
      "Asset integrity management"
    ],
    cta: "Navigate the clean energy transition successfully"
  },
  "transportation-mobility": {
    slug: "transportation-mobility",
    name: "Transportation and Mobility",
    title: "Transportation and Mobility",
    subtitle: "Transportation never stops. Neither do we.",
    image: "/sector_picture/Transportation and Mobility.jpg",
    description: "In a world where logistics are growing in complexity and expectations around safety, emissions and resilience are rising, your systems must do more. From aerospace and automotive to freight, logistics, shipping and rail, we work with you to strengthen product integrity.",
    keyPoints: [
      "Multi-modal transportation expertise",
      "Product integrity assurance",
      "Critical systems verification",
      "Compliance across jurisdictions",
      "Environmental and sourcing goals"
    ],
    challenges: [
      "Complex global supply chains",
      "Safety and emissions compliance",
      "Product integrity maintenance",
      "System resilience requirements",
      "Environmental regulatory changes"
    ],
    solutions: [
      "Product integrity audits",
      "Supply chain compliance assessments",
      "Safety system verifications",
      "Emissions compliance programs",
      "Resilience and business continuity planning",
      "Environmental performance optimization"
    ],
    cta: "Strengthen transportation and mobility operations"
  },
  "technology-telecommunications": {
    slug: "technology-telecommunications",
    name: "Technology and Telecommunications",
    title: "Technology and Telecommunications",
    subtitle: "Keep up with the rapid pace of change in the technology and telecommunications sector",
    image: "/sector_picture/Technology and Telecommunications.jpg",
    description: "With every new technology, business risk evolves. Our specialists understand how to design assurance programmes that build resilience and help manage disruption.",
    keyPoints: [
      "Cybersecurity and data protection",
      "Management systems and best practices",
      "Operational resilience building",
      "Rapid change adaptation",
      "Technology risk assessment"
    ],
    challenges: [
      "Rapidly evolving technology landscape",
      "Cybersecurity threats and vulnerabilities",
      "Data protection and privacy compliance",
      "Operational resilience requirements",
      "Innovation vs. security balance"
    ],
    solutions: [
      "Cybersecurity frameworks and assessments",
      "Data protection compliance programs",
      "Management system development",
      "Business resilience planning",
      "Technology risk audits",
      "Operational best practices implementation"
    ],
    cta: "Build resilience in the technology sector"
  },
  "construction-engineering": {
    slug: "construction-engineering",
    name: "Construction and Engineering",
    title: "Construction and Engineering",
    subtitle: "Helping companies use innovative methods to build the next generation of structures",
    image: "/sector_picture/Construction and Engineering.jpg",
    description: "From our industry-leading experience, NBM is dedicated to helping you minimise risk and seize opportunities that will help your business grow safely and sustainably.",
    keyPoints: [
      "International and regional code compliance",
      "Safety and risk minimization",
      "Sustainable building practices",
      "Inspection and certification authority",
      "Construction best practices"
    ],
    challenges: [
      "Complex regulatory compliance requirements",
      "Safety management across projects",
      "Sustainable construction practices",
      "Quality assurance and inspection",
      "Project resilience and risk management"
    ],
    solutions: [
      "Regulatory compliance assessments",
      "Safety management programs",
      "Quality inspection and certification",
      "Sustainable design audits",
      "Risk assessment and mitigation",
      "Construction best practices training"
    ],
    cta: "Build safely and sustainably with NBM"
  },
  "healthcare-medical": {
    slug: "healthcare-medical",
    name: "Healthcare and Medical",
    title: "Healthcare and Medical",
    subtitle: "Stringent requirements need an experienced partner",
    image: "/sector_picture/Healthcare and Medical.jpg",
    description: "The complex healthcare and medical landscape is adapting and changing constantly. The sector faces significant challenges centered around keeping patients safe and protecting their information.",
    keyPoints: [
      "Medical device regulation compliance",
      "Patient safety assurance",
      "Data protection and cybersecurity",
      "Quality management systems",
      "Healthcare best practices"
    ],
    challenges: [
      "Complex medical device regulations",
      "Patient data protection and privacy",
      "Technology advancement integration",
      "Quality and safety assurance",
      "Cybersecurity threats in healthcare"
    ],
    solutions: [
      "Medical device compliance assessments",
      "Quality management system audits",
      "Patient data protection programs",
      "Healthcare cybersecurity solutions",
      "Regulatory readiness reviews",
      "Safety and risk management"
    ],
    cta: "Ensure patient safety and regulatory compliance"
  },
  "marine-shipping": {
    slug: "marine-shipping",
    name: "Marine and Shipping",
    title: "Marine and Shipping",
    subtitle: "Supporting safe and compliant operations across the global marine sector",
    image: "/sector_picture/Marine and Shipping.jpg",
    description: "The global marine sector operates in some of the most complex and heavily regulated environments in the world. From shipping companies and port operators to cruise lines and offshore operators, NBM partners with organisations across the sector.",
    keyPoints: [
      "Maritime safety and compliance",
      "Port operations optimization",
      "Passenger wellbeing assurance",
      "Cargo protection and integrity",
      "Operational resilience"
    ],
    challenges: [
      "Complex maritime regulations",
      "Safety management across vessels",
      "Environmental compliance",
      "Port operations efficiency",
      "Cybersecurity in maritime systems"
    ],
    solutions: [
      "Maritime safety audits",
      "Compliance assessments and certifications",
      "Port operations optimization",
      "Environmental performance programs",
      "Cybersecurity for maritime systems",
      "Business continuity planning"
    ],
    cta: "Navigate maritime compliance and safety"
  }
};
