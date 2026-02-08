"use client";

import Link from "next/link";
import { useHiring } from "@/lib/hiring-store";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Plus } from "lucide-react";

export default function JobsPage() {
  const { jobs, candidates } = useHiring();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Job Postings</h1>
        <Button asChild>
          <Link href="/jobs/new">
            <Plus className="h-4 w-4 mr-2" />
            New Job
          </Link>
        </Button>
      </div>

      <div className="grid gap-4">
        {jobs.map((job) => {
          const jobCandidates = candidates.filter((c) => c.jobId === job.id);
          return (
            <Link key={job.id} href={`/jobs/${job.id}`}>
              <Card className="hover:bg-accent/50 transition-colors cursor-pointer">
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <h2 className="text-lg font-semibold">{job.title}</h2>
                      <p className="text-sm text-muted-foreground">{job.department}</p>
                      <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                        {job.description}
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <Badge variant={job.status === "open" ? "default" : "secondary"}>
                        {job.status}
                      </Badge>
                      <span className="text-sm text-muted-foreground">
                        {jobCandidates.length} candidate{jobCandidates.length !== 1 ? "s" : ""}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
        {jobs.length === 0 && (
          <p className="text-center text-muted-foreground py-8">
            No job postings yet. Create your first one!
          </p>
        )}
      </div>
    </div>
  );
}
