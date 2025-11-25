export enum AnalysisType {
  JOB = 'JOB',
  PHISHING = 'PHISHING',
  PAYMENT_CONTEXT = 'PAYMENT_CONTEXT',
  IDENTITY = 'IDENTITY',
  RESUME_ANALYSIS = 'RESUME_ANALYSIS',
  AUDIO_ANALYSIS = 'AUDIO_ANALYSIS'
}

export enum RiskLevel {
  SAFE = 'SAFE',
  SUSPICIOUS = 'SUSPICIOUS',
  DANGER = 'DANGER'
}

export interface AnalysisResult {
  riskScore: number; // 0 to 100
  riskLevel: RiskLevel;
  verdict: string;
  redFlags: string[];
  safePoints: string[];
  advice: string;
}

export interface ResumeAnalysisResult {
  atsScore: number;
  matchLevel: 'High' | 'Medium' | 'Low';
  professionalSummary: string;
  missingKeywords: string[];
  formattingIssues: string[];
  improvements: string[];
  recommendedRoles: string[];
  searchQueries: string[]; // For generating job search links
}

export type ResumeTheme = 'modern' | 'classic' | 'minimal';

export interface ResumeData {
  fullName: string;
  title: string;
  contact: {
    email: string;
    phone: string;
    location: string;
    linkedin: string;
    portfolio?: string;
  };
  summary: string;
  skills: string[];
  experience: {
    role: string;
    company: string;
    duration: string;
    points: string[];
  }[];
  education: {
    degree: string;
    school: string;
    year: string;
  }[];
  projects: {
    name: string;
    description: string;
    tech?: string;
  }[];
}

export interface PaymentValidationResult {
  isValidFormat: boolean;
  provider?: string;
  type: 'UPI' | 'CREDIT_CARD';
  error?: string;
}

export interface FileData {
  data: string; // Base64
  mimeType: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}