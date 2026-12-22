import type { PortfolioData } from '../types/portfolio';
import { getSupabase, isSupabaseConfigured, PORTFOLIO_ROW_ID } from './supabase';

export const EMPTY_PORTFOLIO_DATA: PortfolioData = {
  version: 1,
  updatedAt: '',
  profile: {
    name: '',
    shortName: '',
    title: '',
    availability: '',
    summary: '',
    phone: '',
    email: '',
    location: '',
    avatarUrl: '',
    resumeFileName: 'Resume.pdf',
    resumeDataUrl: '',
    social: {
      github: '',
      linkedin: '',
      website: '',
    },
    copyrightYear: new Date().getFullYear().toString(),
  },
  skillGroups: [],
  projects: [],
  milestones: [],
  education: [],
};

function normalizeData(partial: Partial<PortfolioData>): PortfolioData {
  return {
    version: partial.version ?? EMPTY_PORTFOLIO_DATA.version,
    updatedAt: partial.updatedAt ?? '',
    profile: {
      ...EMPTY_PORTFOLIO_DATA.profile,
      ...(partial.profile ?? {}),
      social: {
        ...EMPTY_PORTFOLIO_DATA.profile.social,
        ...(partial.profile?.social ?? {}),
      },
    },
    skillGroups: Array.isArray(partial.skillGroups) ? partial.skillGroups : [],
    projects: Array.isArray(partial.projects) ? partial.projects : [],
    milestones: Array.isArray(partial.milestones) ? partial.milestones : [],
    education: Array.isArray(partial.education) ? partial.education : [],
  };
}

/**
 * Loads portfolio data live from Supabase PostgreSQL.
 */
export async function loadPortfolioData(): Promise<PortfolioData> {
  if (!isSupabaseConfigured()) {
    throw new Error(
      'Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY to your environment.'
    );
  }

  const supabase = getSupabase();
  const { data, error } = await supabase
    .from('portfolio')
    .select('data')
    .eq('id', PORTFOLIO_ROW_ID)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }

  if (!data?.data) {
    throw new Error('Portfolio data has not been seeded in Supabase yet.');
  }

  return normalizeData(data.data as Partial<PortfolioData>);
}
