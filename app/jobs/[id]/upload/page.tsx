"use client";

import { use } from "react";
import Link from "next/link";
import { useHiring } from "@/lib/hiring-store";
import { ResumeUploader } from "@/components/resume-uploader";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import type { ParsedResume } from "@/lib/types";

export default function UploadPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { getJob, addCandidate } = useHiring();
  const job = getJob(id);

  if (!job) {
    return <p className="text-center text-muted-foreground py-8">Job not found.</p>;
  }

  const handleCandidateReady = (data: {
    parsedData: ParsedResume;
    resumeText: string;
    matchScore: number;
    matchAnalysis: string;
  }) => {
    addCandidate({
      id: `cand-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      jobId: job.id,
      name: data.parsedData.name,
      email: data.parsedData.email,
      phone: data.parsedData.phone,
      resumeText: data.resumeText,
      parsedData: data.parsedData,
      matchScore: data.matchScore,
      matchAnalysis: data.matchAnalysis,
      stage: "applied",
      createdAt: new Date().toISOString(),
    });
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Button asChild variant="ghost" size="sm">
          <Link href={`/jobs/${job.id}`}>
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back
          </Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold">Upload Resumes</h1>
          <p className="text-muted-foreground">for {job.title}</p>
        </div>
      </div>

      <ResumeUploader
        jobId={job.id}
        jobRequirements={job.requirements}
        jobDescription={job.description}
        onCandidateReady={handleCandidateReady}
      />
    </div>
  );
}
