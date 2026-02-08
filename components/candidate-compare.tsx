"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import type { Candidate, ComparisonResult } from "@/lib/types";
import { cn } from "@/lib/utils";

function scoreColor(score: number) {
  if (score > 80) return "text-green-600 dark:text-green-400";
  if (score >= 50) return "text-yellow-600 dark:text-yellow-400";
  return "text-red-600 dark:text-red-400";
}

interface CandidateCompareProps {
  candidates: Candidate[];
  comparison: ComparisonResult;
}

export function CandidateCompare({ candidates, comparison }: CandidateCompareProps) {
  return (
    <div className="space-y-6">
      <div className={cn("grid gap-4", candidates.length === 2 ? "grid-cols-2" : "grid-cols-3")}>
        {candidates.map((candidate) => (
          <Card key={candidate.id}>
            <CardHeader>
              <CardTitle className="text-base">{candidate.name}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span>Match Score</span>
                  <span className={cn("font-bold", scoreColor(candidate.matchScore))}>
                    {candidate.matchScore}
                  </span>
                </div>
                <Progress value={candidate.matchScore} className="h-2" />
              </div>

              <div className="space-y-1">
                <p className="text-xs font-medium text-muted-foreground">Skills</p>
                <div className="flex flex-wrap gap-1">
                  {candidate.parsedData.skills.slice(0, 6).map((skill) => (
                    <Badge key={skill} variant="secondary" className="text-xs">
                      {skill}
                    </Badge>
                  ))}
                  {candidate.parsedData.skills.length > 6 && (
                    <Badge variant="secondary" className="text-xs">
                      +{candidate.parsedData.skills.length - 6}
                    </Badge>
                  )}
                </div>
              </div>

              <div className="space-y-1">
                <p className="text-xs font-medium text-muted-foreground">Experience</p>
                {candidate.parsedData.experience.map((exp, i) => (
                  <p key={i} className="text-xs">
                    {exp.title} at {exp.company}
                  </p>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">AI Comparison</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm">{comparison.summary}</p>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Criterion</TableHead>
                {candidates.map((c) => (
                  <TableHead key={c.id}>{c.name}</TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {comparison.criteria.map((criterion, i) => (
                <TableRow key={i}>
                  <TableCell className="font-medium">{criterion.criterion}</TableCell>
                  {criterion.candidates.map((rating, j) => (
                    <TableCell key={j}>{rating.rating}</TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>

          <div className="border-t pt-4">
            <h4 className="text-sm font-semibold mb-1">Recommendation</h4>
            <p className="text-sm text-muted-foreground">{comparison.recommendation}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
