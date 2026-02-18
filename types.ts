
export enum View {
  DASHBOARD = 'DASHBOARD',
  RESUME_MENTOR = 'RESUME_MENTOR',
  CAREER_PLANNER = 'CAREER_PLANNER',
  SKILL_ADVISOR = 'SKILL_ADVISOR',
  CHAT = 'CHAT'
}

export interface User {
  name: string;
  email: string;
  studentId: string;
  major: string;
}

export interface ResumeAnalysis {
  score: number;
  pros: string[];
  cons: string[];
  missingKeywords: string[];
  suggestedActionItems: string[];
  formattingScore: number;
  contentScore: number;
}

export interface RoadmapStep {
  title: string;
  description: string;
  timeframe: string;
  resources: string[];
}

export interface CareerPath {
  role: string;
  overview: string;
  salaryExpectation: string;
  roadmap: RoadmapStep[];
}

export interface SkillRecommendation {
  skill: string;
  reason: string;
  proficiencyNeeded: string;
  learningResources: { title: string; url: string }[];
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}
