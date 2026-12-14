
export type EducationLevel =
  | "Ensino Médio Técnico"
  | "Técnico"
  | "Tecnólogo"
  | "Profissionalizante"
  | "Graduação"
  | "Pós-graduação";

export type EducationStatus =
  | "completed"
  | "in_progress"
  | "paused";

export type JourneyCategory =
  | "knowledge"
  | "experience"
  | "challenge"
  | "research"
  | "achievement";

export interface JourneyEntry {
  image: string;
  title: string;
  description: string;
  category?: JourneyCategory;
  technologies?: string[];
}

export type EmploymentType =
  | "CLT"
  | "Aprendiz"
  | "Estágio"
  | "PJ"
  | "Freelancer"
  | "Outro";

interface TimelineBase {
  id: number;

  institution: string;
  logo: string;
  website?: string;
  linkedin?: string;

  title: string;

  startDate: number;
  endDate?: number;
  isCurrent: boolean;

  impactStatement: string;
  journey: JourneyEntry[];
  skills?: string[];
  highlights?: string[];
  topics?: string[];
}

export interface EducationEntry extends TimelineBase {
  level?: EducationLevel;
  status?: EducationStatus;
  modality?: "Presencial" | "EAD" | "Híbrido";
  workloadHours?: number;
  certificateUrl?: string;
  expectedEndDate?: number;
}

export interface ExperienceEntry extends TimelineBase {
  employmentType?: EmploymentType;
}

export type TimelineEntry = EducationEntry | ExperienceEntry;
