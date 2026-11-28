export type SocialLink = {
  label: string;
  href: string;
  external?: boolean;
};

export type EducationEntry = {
  degree: string;
  field: string;
  institution: string | null;
  graduationYear: string | null;
  notes?: string;
};

export type ReportedStat = {
  id: string;
  label: string;
  value: string;
  /** When true, UI must present this as a reported achievement, not a verified metric. */
  reported: boolean;
  detail?: string;
};

export type LeadershipCapability = {
  title: string;
  description: string;
};

export type Profile = {
  fullName: string;
  shortName: string;
  location: string;
  professionalTitle: string;
  headline: string;
  subheadline: string;
  summary: string[];
  yearsExperienceLabel: string;
  email: string;
  linkedInUrl: string;
  githubUrl: string;
  cvPath: string;
  /** Set true only after the PDF is placed in public/documents. */
  cvAvailable: boolean;
  profileImageSrc: string;
  profileImageAlt: string;
  education: EducationEntry[];
  leadership: LeadershipCapability[];
  stats: ReportedStat[];
  aboutHighlights: string[];
  aiInterestSummary: string;
};
