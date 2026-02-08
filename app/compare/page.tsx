"use client";

import { useState } from "react";
import { useHiring } from "@/lib/hiring-store";
import { CandidateCompare } from "@/components/candidate-compare";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { Loader2 } from "lucide-react";
import type { Candidate, ComparisonResult } from "@/lib/types";

export default function ComparePage() {
  const { jobs, candidates } = useHiring();
  const [selectedJobId, setSelectedJobId] = useState<string>("");
  const [selectedCandidateIds, setSelectedCandidateIds] = useState<Set<string>>(new Set());
  const [comparison, setComparison] = useState<ComparisonResult | null>(null);
  const [loading, setLoading] = useState(false);

  const jobCandidates = selectedJobId
    ? candidates.filter((c) => c.jobId === selectedJobId)
    : [];

  const selectedJob = jobs.find((j) => j.id === selectedJobId);

  const toggleCandidate = (id: string) => {
    setSelectedCandidateIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else if (next.size < 3) {
        next.add(id);
      }
      return next;
    });
    setComparison(null);
  };

  const handleCompare = async () => {
    if (selectedCandidateIds.size < 2 || !selectedJob) return;

    setLoading(true);
    try {
      const selectedCandidates = candidates.filter((c) => selectedCandidateIds.has(c.id));
      const res = await fetch("/api/compare", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          candidates: selectedCandidates.map((c) => ({
            name: c.name,
            skills: c.parsedData.skills,
            experience: c.parsedData.experience,
            matchScore: c.matchScore,
            summary: c.parsedData.summary,
          })),
          jobDescription: selectedJob.description,
          jobRequirements: selectedJob.requirements,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setComparison(data);
      }
    } catch (error) {
      console.error("Comparison failed:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Compare Candidates</h1>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Select Job and Candidates</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Job</label>
            <Select
              value={selectedJobId}
              onValueChange={(v) => {
                setSelectedJobId(v);
                setSelectedCandidateIds(new Set());
                setComparison(null);
              }}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select a job..." />
              </SelectTrigger>
              <SelectContent>
                {jobs.map((job) => (
                  <SelectItem key={job.id} value={job.id}>
                    {job.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {jobCandidates.length > 0 && (
            <div className="space-y-2">
              <label className="text-sm font-medium">
                Candidates (select 2-3)
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {jobCandidates
                  .sort((a, b) => b.matchScore - a.matchScore)
                  .map((candidate) => (
                    <button
                      key={candidate.id}
                      type="button"
                      onClick={() => toggleCandidate(candidate.id)}
                      className={`flex items-center justify-between p-3 rounded-lg border text-left transition-colors ${
                        selectedCandidateIds.has(candidate.id)
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/50"
                      }`}
                    >
                      <div>
                        <p className="text-sm font-medium">{candidate.name}</p>
                        <p className="text-xs text-muted-foreground">
                          Score: {candidate.matchScore}
                        </p>
                      </div>
                      <div
                        className={`h-4 w-4 rounded-sm border ${
                          selectedCandidateIds.has(candidate.id)
                            ? "bg-primary border-primary"
                            : "border-muted-foreground/30"
                        }`}
                      />
                    </button>
                  ))}
              </div>
            </div>
          )}

          <Button
            onClick={handleCompare}
            disabled={selectedCandidateIds.size < 2 || loading}
          >
            {loading && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
            Compare {selectedCandidateIds.size} Candidates
          </Button>
        </CardContent>
      </Card>

      {comparison && (
        <CandidateCompare
          candidates={candidates.filter((c) => selectedCandidateIds.has(c.id))}
          comparison={comparison}
        />
      )}
    </div>
  );
}
