"use client";

import React, { createContext, useContext, useState, useCallback, ReactNode } from "react";
import type { Job, Candidate, InterviewQuestion } from "./types";
import seedJobs from "@/data/seed/jobs.json";
import seedCandidates from "@/data/seed/candidates.json";
import seedInterviewQuestions from "@/data/seed/interview-questions.json";

interface HiringStore {
  jobs: Job[];
  candidates: Candidate[];
  interviewQuestions: Record<string, InterviewQuestion[]>;
  addJob: (job: Job) => void;
  addCandidate: (candidate: Candidate) => void;
  updateCandidate: (id: string, updates: Partial<Candidate>) => void;
  setCandidateMatch: (id: string, score: number, analysis: string) => void;
  addInterviewQuestions: (candidateId: string, questions: InterviewQuestion[]) => void;
  getJobCandidates: (jobId: string) => Candidate[];
  getJob: (id: string) => Job | undefined;
  getCandidate: (id: string) => Candidate | undefined;
}

const HiringContext = createContext<HiringStore | null>(null);

export function HiringProvider({ children }: { children: ReactNode }) {
  const [jobs, setJobs] = useState<Job[]>(seedJobs as Job[]);
  const [candidates, setCandidates] = useState<Candidate[]>(seedCandidates as Candidate[]);
  const [interviewQuestions, setInterviewQuestions] = useState<Record<string, InterviewQuestion[]>>(
    seedInterviewQuestions as Record<string, InterviewQuestion[]>
  );

  const addJob = useCallback((job: Job) => {
    setJobs((prev) => [...prev, job]);
  }, []);

  const addCandidate = useCallback((candidate: Candidate) => {
    setCandidates((prev) => [...prev, candidate]);
  }, []);

  const updateCandidate = useCallback((id: string, updates: Partial<Candidate>) => {
    setCandidates((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...updates } : c))
    );
  }, []);

  const setCandidateMatch = useCallback((id: string, score: number, analysis: string) => {
    setCandidates((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, matchScore: score, matchAnalysis: analysis } : c
      )
    );
  }, []);

  const addInterviewQuestions = useCallback(
    (candidateId: string, questions: InterviewQuestion[]) => {
      setInterviewQuestions((prev) => ({ ...prev, [candidateId]: questions }));
    },
    []
  );

  const getJobCandidates = useCallback(
    (jobId: string) => candidates.filter((c) => c.jobId === jobId),
    [candidates]
  );

  const getJob = useCallback(
    (id: string) => jobs.find((j) => j.id === id),
    [jobs]
  );

  const getCandidate = useCallback(
    (id: string) => candidates.find((c) => c.id === id),
    [candidates]
  );

  return (
    <HiringContext.Provider
      value={{
        jobs,
        candidates,
        interviewQuestions,
        addJob,
        addCandidate,
        updateCandidate,
        setCandidateMatch,
        addInterviewQuestions,
        getJobCandidates,
        getJob,
        getCandidate,
      }}
    >
      {children}
    </HiringContext.Provider>
  );
}

export function useHiring() {
  const context = useContext(HiringContext);
  if (!context) {
    throw new Error("useHiring must be used within a HiringProvider");
  }
  return context;
}
