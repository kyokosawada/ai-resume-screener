"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import type { Candidate } from "@/lib/types";
import { cn } from "@/lib/utils";

function scoreColor(score: number) {
  if (score > 80) return "text-green-600 dark:text-green-400";
  if (score >= 50) return "text-yellow-600 dark:text-yellow-400";
  return "text-red-600 dark:text-red-400";
}

function progressColor(score: number) {
  if (score > 80) return "[&>div]:bg-green-500";
  if (score >= 50) return "[&>div]:bg-yellow-500";
  return "[&>div]:bg-red-500";
}

export function MatchAnalysis({ candidate }: { candidate: Candidate }) {
  const matchedSkills = candidate.parsedData.skills.filter((skill) =>
    candidate.matchAnalysis.toLowerCase().includes(skill.toLowerCase())
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Match Analysis</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Match Score</span>
            <span className={cn("text-2xl font-bold", scoreColor(candidate.matchScore))}>
              {candidate.matchScore}
            </span>
          </div>
          <Progress
            value={candidate.matchScore}
            className={cn("h-3", progressColor(candidate.matchScore))}
          />
        </div>

        <div className="space-y-2">
          <h4 className="text-sm font-medium">Skills</h4>
          <div className="flex flex-wrap gap-1">
            {candidate.parsedData.skills.map((skill) => (
              <Badge
                key={skill}
                variant="outline"
                className={cn(
                  "text-xs",
                  matchedSkills.includes(skill)
                    ? "border-green-500 text-green-700 dark:text-green-300 bg-green-50 dark:bg-green-900/20"
                    : ""
                )}
              >
                {skill}
              </Badge>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <h4 className="text-sm font-medium">Assessment</h4>
          <p className="text-sm text-muted-foreground">{candidate.matchAnalysis}</p>
        </div>
      </CardContent>
    </Card>
  );
}
