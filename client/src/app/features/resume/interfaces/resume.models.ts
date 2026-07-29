export interface ResumeFile {
  id: string;
  name: string;
  size: string;
  uploadDate: string;
  url?: string;
  status: 'uploaded' | 'uploading' | 'error';
  progress?: number;
}

export interface AtsScore {
  overall: number;
  status: 'Excellent' | 'Good' | 'Fair' | 'Needs Improvement';
  keywordMatch: number;
  formattingScore: number;
  impactMetricsScore: number;
}

export interface SkillsData {
  technical: string[];
  soft: string[];
  missing: string[];
}

export interface StrengthCategory {
  name: string;
  score: number;
  status: string;
}

export interface AiSuggestionItem {
  id: string;
  title: string;
  description: string;
  category: 'Impact' | 'Skills' | 'Formatting' | 'Leadership';
  severity: 'High' | 'Medium' | 'Low';
  icon: string;
}

export interface ResumeHistoryItem {
  id: string;
  fileName: string;
  score: number;
  uploadDate: string;
  size: string;
  isCurrent: boolean;
}
