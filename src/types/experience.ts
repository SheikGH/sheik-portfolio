export type EmploymentStatus = "current" | "previous";

export type ExperienceEntry = {
  id: string;
  organization: string;
  role: string | null;
  location: string | null;
  startDate: string | null;
  endDate: string | null;
  employmentStatus: EmploymentStatus;
  /** When false, UI shows "Dates TBD" instead of inventing values. */
  datesVerified: boolean;
  summary: string;
  responsibilities: string[];
  technologies: string[];
  achievements: string[];
  projectAssociation?: string;
  sortOrder: number;
};
