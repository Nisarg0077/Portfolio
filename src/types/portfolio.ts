export interface SocialLinks {
  github: string;
  linkedin: string;
  website?: string;
}

export interface Profile {
  name: string;
  shortName: string;
  title: string;
  availability: string;
  summary: string;
  phone: string;
  email: string;
  location: string;
  avatarUrl: string; // Cloudflare R2 URL, Data URL, or empty string (falls back to monogram)
  avatarKey?: string; // R2 object key for cleanup on replace
  resumeFileName: string;
  resumeDataUrl: string; // Cloudflare R2 URL or uploaded PDF Data URL
  resumeKey?: string; // R2 object key for cleanup on replace
  social: SocialLinks;
  copyrightYear: string;
}

export interface SkillGroup {
  id: string;
  category: string;
  skills: string[];
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  tags: string[];
  category: string;
  githubUrl: string;
  liveUrl: string;
  imageUrl: string; // Cloudflare R2 URL, Data URL, or external URL
  imageKey?: string; // R2 object key for cleanup on replace
  featured: boolean;
  date: string; // YYYY-MM or display text
}

export type MilestoneType =
  | 'project'
  | 'achievement'
  | 'education'
  | 'experience'
  | 'certification'
  | 'learning';

export interface Milestone {
  id: string;
  type: MilestoneType;
  title: string;
  organization: string;
  date: string; // YYYY-MM-DD or YYYY-MM
  description: string;
  tags: string[];
  imageUrl: string; // Optional attached image (Cloudflare R2 URL, Data URL, or URL)
  imageKey?: string; // R2 object key for cleanup on replace
  linkUrl: string;
  linkLabel: string;
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  period: string;
  location: string;
  details: string;
}

export interface PortfolioData {
  version: number;
  updatedAt: string;
  profile: Profile;
  skillGroups: SkillGroup[];
  projects: Project[];
  milestones: Milestone[];
  education: Education[];
}
