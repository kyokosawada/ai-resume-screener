"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import type { Candidate } from "@/lib/types";
import { cn } from "@/lib/utils";

function scoreColor(score: number) {
  if (score > 80) return "text-green-600 dark:text-green-400";
  if (score >= 50) return "text-yellow-600 dark:text-yellow-400";
  return "text-red-600 dark:text-red-400";
}

function scoreBg(score: number) {
  if (score > 80) return "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300";
  if (score >= 50) return "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300";
  return "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300";
}

export function CandidateTable({ candidates }: { candidates: Candidate[] }) {
  const sorted = [...candidates].sort((a, b) => b.matchScore - a.matchScore);

  if (sorted.length === 0) {
    return (
      <p className="text-center text-muted-foreground py-8">
        No candidates yet. Upload resumes to get started.
      </p>
    );
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Email</TableHead>
          <TableHead>Match Score</TableHead>
          <TableHead>Stage</TableHead>
          <TableHead>Top Skills</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {sorted.map((candidate) => (
          <TableRow key={candidate.id}>
            <TableCell>
              <Link
                href={`/candidates/${candidate.id}`}
                className="font-medium hover:underline"
              >
                {candidate.name}
              </Link>
            </TableCell>
            <TableCell className="text-muted-foreground">{candidate.email}</TableCell>
            <TableCell>
              <span className={cn("font-semibold", scoreColor(candidate.matchScore))}>
                {candidate.matchScore}
              </span>
            </TableCell>
            <TableCell>
              <Badge variant="outline" className="capitalize">
                {candidate.stage}
              </Badge>
            </TableCell>
            <TableCell>
              <div className="flex flex-wrap gap-1">
                {candidate.parsedData.skills.slice(0, 3).map((skill) => (
                  <Badge key={skill} variant="secondary" className="text-xs">
                    {skill}
                  </Badge>
                ))}
                {candidate.parsedData.skills.length > 3 && (
                  <Badge variant="secondary" className="text-xs">
                    +{candidate.parsedData.skills.length - 3}
                  </Badge>
                )}
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
