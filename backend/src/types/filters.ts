export interface CandidateFilters {
  skills?: string[];
  skillLevels?: SkillLevelFilter[];
  experienceYears?: RangeFilter;
  experienceLevels?: ExperienceLevel[];
  educationLevels?: EducationLevel[];
  locationType?: LocationType[];
  locations?: string[];
  remoteOnly?: boolean;
  salaryRange?: RangeFilter;
  hasVideoCV?: boolean;
  aiMatchScoreMin?: number;
  sortBy?: SortOption;
  sortOrder?: 'asc' | 'desc';
  page?: number;
  limit?: number;
}

export interface SkillLevelFilter {
  skillId: string;
  minLevel: 'beginner' | 'intermediate' | 'advanced' | 'expert';
}

export interface RangeFilter {
  min?: number;
  max?: number;
}

export type ExperienceLevel = 'entry' | 'mid' | 'senior' | 'executive';
export type EducationLevel = 'high_school' | 'bachelor' | 'master' | 'phd';
export type LocationType = 'remote' | 'hybrid' | 'onsite';
export type SortOption = 'relevance' | 'experience' | 'match_score' | 'created_at';

