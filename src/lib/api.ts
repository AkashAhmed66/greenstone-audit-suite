/**
 * Mock API layer — imitates async fetch responses while reading from local JSON.
 * Swap these functions with real fetch() calls when the backend is ready;
 * the rest of the app does not need to change.
 */
import servicesData from "@/data/services.json";
import certificatesData from "@/data/certificates.json";
import sustainabilityData from "@/data/sustainability.json";
import trainingsData from "@/data/trainings.json";

export type ServiceItem = { name: string; summary: string };
export type ServiceCategory = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  icon: string;
  items: ServiceItem[];
};

export type Certificate = {
  id: string;
  holder: string;
  standard: string;
  scope: string;
  issuedOn: string;
  expiresOn: string;
  status: "Valid" | "Expired" | "Suspended";
  country: string;
};

export type SustainabilityPayload = typeof sustainabilityData;

export type TrainingCourse = {
  slug: string;
  title: string;
  category: string;
  duration: string;
  level: string;
  format: string;
  summary: string;
};

export type TrainingSchedule = {
  id: string;
  courseSlug: string;
  courseTitle: string;
  startDate: string;
  endDate: string;
  city: string;
  venue: string;
  seats: number;
  fee: string;
  status: string;
};

const delay = <T,>(value: T, ms = 250): Promise<T> =>
  new Promise((resolve) => setTimeout(() => resolve(value), ms));

export const api = {
  getServiceCategories: (): Promise<ServiceCategory[]> =>
    delay(servicesData.categories as ServiceCategory[]),
  getServiceCategory: (slug: string): Promise<ServiceCategory | undefined> =>
    delay((servicesData.categories as ServiceCategory[]).find((c) => c.slug === slug)),
  verifyCertificate: (id: string): Promise<Certificate | null> => {
    const trimmed = id.trim().toLowerCase();
    const match = (certificatesData.certificates as Certificate[]).find(
      (c) => c.id.toLowerCase() === trimmed,
    );
    return delay(match ?? null, 500);
  },
  getSustainability: (): Promise<SustainabilityPayload> => delay(sustainabilityData),
  getTrainingCourses: (): Promise<TrainingCourse[]> =>
    delay(trainingsData.courses as TrainingCourse[]),
  getTrainingSchedules: (): Promise<TrainingSchedule[]> =>
    delay(trainingsData.schedules as TrainingSchedule[]),
};
