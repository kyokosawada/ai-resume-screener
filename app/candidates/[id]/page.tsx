"use client";

import { use } from "react";
import Link from "next/link";
import { useHiring } from "@/lib/hiring-store";
import { MatchAnalysis } from "@/components/match-analysis";
import { InterviewQuestions } from "@/components/interview-questions";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Mail, Phone, Briefcase, GraduationCap } from "lucide-react";

export default function CandidateDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { getCandidate, getJob, interviewQuestions, addInterviewQuestions } = useHiring();
  const candidate = getCandidate(id);

  if (!candidate) {
    return <p className="text-center text-muted-foreground py-8">Candidate not found.</p>;
  }

  const job = getJob(candidate.jobId);
  const questions = interviewQuestions[candidate.id];

  const handleGenerateQuestions = async () => {
    try {
      const res = await fetch("/api/interview-questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          candidate: {
            name: candidate.name,
            skills: candidate.parsedData.skills,
            experience: candidate.parsedData.experience,
            education: candidate.parsedData.education,
            summary: candidate.parsedData.summary,
          },
          matchScore: candidate.matchScore,
          matchAnalysis: candidate.matchAnalysis,
          jobTitle: job?.title,
          jobRequirements: job?.requirements,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        addInterviewQuestions(candidate.id, data.questions);
      }
    } catch (error) {
      console.error("Failed to generate questions:", error);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button asChild variant="ghost" size="sm">
          <Link href={job ? `/jobs/${job.id}` : "/jobs"}>
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back
          </Link>
        </Button>
      </div>

      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold">{candidate.name}</h1>
          {job && <p className="text-muted-foreground">Applied for: {job.title}</p>}
        </div>
        <Badge variant="outline" className="capitalize text-sm">
          {candidate.stage}
        </Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Contact Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <Mail className="h-4 w-4 text-muted-foreground" />
                {candidate.email}
              </div>
              {candidate.phone && (
                <div className="flex items-center gap-2 text-sm">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  {candidate.phone}
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm">{candidate.parsedData.summary}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Experience</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {candidate.parsedData.experience.map((exp, i) => (
                <div key={i} className="border-l-2 border-primary/30 pl-4">
                  <div className="flex items-center gap-2">
                    <Briefcase className="h-4 w-4 text-muted-foreground" />
                    <h4 className="font-medium text-sm">{exp.title}</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {exp.company} | {exp.duration}
                  </p>
                  <p className="text-sm mt-1">{exp.description}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Education</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {candidate.parsedData.education.map((edu, i) => (
                <div key={i} className="flex items-center gap-2">
                  <GraduationCap className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium">{edu.degree}</p>
                    <p className="text-xs text-muted-foreground">
                      {edu.institution} ({edu.year})
                    </p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <MatchAnalysis candidate={candidate} />
          <InterviewQuestions
            candidate={candidate}
            questions={questions}
            onGenerate={handleGenerateQuestions}
          />
        </div>
      </div>
    </div>
  );
}
