export type InterviewStep = 'SETUP' | 'INSTRUCTIONS' | 'PERMISSIONS' | 'LIVE' | 'SUMMARY';

export interface InterviewConfig {
  company: string;
  role: string;
  experience: string;
  difficulty: string;
  type: string;
  durationMinutes: number;
  language: string;
  resumeFileId: string;
  questionCount?: number;
  communicationStyle?: string;
}

export interface InterviewQuestion {
  id: string;
  index: number;
  category: string;
  title: string;
  description: string;
  keyTopics: string[];
  expectedPoints: string[];
}

export interface TranscriptMessage {
  id: string;
  sender: 'AI_INTERVIEWER' | 'CANDIDATE';
  speakerName: string;
  avatarUrl?: string;
  text: string;
  timestamp: string;
  isStreaming?: boolean;
}

export interface SessionMetrics {
  completionPercentage: number;
  questionsTotal: number;
  currentQuestionIndex: number;
  confidenceScore: number;
  fillerWordsCount: number;
  speakingTimeSeconds: number;
}
