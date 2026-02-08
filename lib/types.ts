export interface Job {
  id: string;
  title: string;
  department: string;
  description: string;
  requirements: string[];
  niceToHaves: string[];
  status: "open" | "closed" | "draft";
  createdAt: string;
}

export type CandidateStage = "applied" | "screening" | "interview" | "offer" | "hired" | "rejected";

export interface Candidate {
  id: string;
  jobId: string;
  name: string;
  email: string;
  phone: string | null;
  resumeText: string;
  parsedData: ParsedResume;
  matchScore: number;
  matchAnalysis: string;
  stage: CandidateStage;
  createdAt: string;
}

export interface ParsedResume {
  name: string;
  email: string;
  phone: string | null;
  skills: string[];
  experience: WorkExperience[];
  education: Education[];
  summary: string;
}

export interface WorkExperience {
  title: string;
  company: string;
  duration: string;
  description: string;
}

export interface Education {
  degree: string;
  institution: string;
  year: string;
}

export interface MatchResult {
  score: number;
  matchedSkills: string[];
  missingSkills: string[];
  assessment: string;
}

export interface InterviewQuestion {
  question: string;
  category: "technical" | "behavioral" | "gap-probing";
  reasoning: string;
}

export interface ComparisonResult {
  summary: string;
  criteria: { criterion: string; candidates: { name: string; rating: string }[] }[];
  recommendation: string;
}
