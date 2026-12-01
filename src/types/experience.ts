import type { StaticImageData } from "next/image";

export interface Experience {
  id: string;
  role: string;
  company: string;
  companyUrl?: string;
  location: string;
  startDate: string;
  endDate: string;
  description: string;
  highlights: string[];
  technologies: string[];
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  institutionUrl?: string;
  logo?: StaticImageData | string;
  location: string;
  startDate: string;
  endDate: string;
  description?: string;
}
