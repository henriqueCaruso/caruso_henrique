export type Language = 'en' | 'pt';

export type BilingualText = {
  en: string;
  pt: string;
};

export type BilingualList = {
  en: string[];
  pt: string[];
};

export interface ContactInfo {
  email: string;
  location: BilingualText;
  github: string;
  linkedin: string;
  website?: string;
  isPlaceholderNote?: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: BilingualText;
  period: BilingualText;
  location?: BilingualText;
  summary: BilingualText;
  responsibilities: BilingualList;
  technologies: string[];
  evidenceIds?: string[];
  isCurrent?: boolean;
}

export type ProjectVisibility = 'public' | 'private' | 'case_study';

export interface ProjectItem {
  id: string;
  title: BilingualText;
  shortDescription: BilingualText;
  problem: BilingualText;
  approach: BilingualText;
  result: BilingualText;
  technologies: string[];
  repositoryUrl?: string;
  liveUrl?: string;
  visibility: ProjectVisibility;
  featured: boolean;
  evidenceIds?: string[];
}

export interface CourseItem {
  id: string;
  name: BilingualText;
  issuer: string;
  issueDate: string;
  credentialUrl?: string;
  certificateFileUrl?: string;
  relatedSkills: string[];
  description: BilingualText;
  featured: boolean;
}

export interface SkillCategory {
  id: string;
  name: BilingualText;
  skills: string[];
}

export interface EvidenceItem {
  id: string;
  title: BilingualText;
  description: BilingualText;
  skillNames: string[];
  relatedExperienceIds?: string[];
  relatedProjectIds?: string[];
  type: 'automation' | 'integration' | 'quality' | 'ai' | 'documentation';
}

export interface ProfileData {
  name: string;
  headline: BilingualText;
  summary: BilingualText;
  shortIntro: BilingualText;
  contact: ContactInfo;
  targetRoles: BilingualList;
  experiences: ExperienceItem[];
  projects: ProjectItem[];
  courses: CourseItem[];
  skillCategories: SkillCategory[];
  skillsList: string[];
  evidence: EvidenceItem[];
  writingPreferences: {
    tone: string;
    avoidInventions: boolean;
    preserveVoice: boolean;
  };
}
