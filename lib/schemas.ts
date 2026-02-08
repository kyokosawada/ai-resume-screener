import { z } from "zod";

export const parsedResumeSchema = z.object({
  name: z.string(),
  email: z.string(),
  phone: z.string().nullable(),
  skills: z.array(z.string()),
  experience: z.array(z.object({
    title: z.string(),
    company: z.string(),
    duration: z.string(),
    description: z.string(),
  })),
  education: z.array(z.object({
    degree: z.string(),
    institution: z.string(),
    year: z.string(),
  })),
  summary: z.string(),
});

export const matchResultSchema = z.object({
  score: z.number().min(0).max(100),
  matchedSkills: z.array(z.string()),
  missingSkills: z.array(z.string()),
  assessment: z.string(),
});

export const rankingSchema = z.object({
  rankings: z.array(z.object({
    candidateId: z.string(),
    rank: z.number(),
    reasoning: z.string(),
  })),
});

export const interviewQuestionsSchema = z.object({
  questions: z.array(z.object({
    question: z.string(),
    category: z.enum(["technical", "behavioral", "gap-probing"]),
    reasoning: z.string(),
  })),
});

export const comparisonSchema = z.object({
  summary: z.string(),
  criteria: z.array(z.object({
    criterion: z.string(),
    candidates: z.array(z.object({
      name: z.string(),
      rating: z.string(),
    })),
  })),
  recommendation: z.string(),
});
