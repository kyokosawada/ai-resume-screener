"use client";

import { use } from "react";
import Link from "next/link";
import { useHiring } from "@/lib/hiring-store";
import { CandidateTable } from "@/components/candidate-table";
import { CandidatePipeline } from "@/components/candidate-pipeline";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Upload, Download } from "lucide-react";
import { exportCandidatesCSV } from "@/lib/export";

export default function JobDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { getJob, getJobCandidates } = useHiring();
  const job = getJob(id);

  if (!job) {
    return <p className="text-center text-muted-foreground py-8">Job not found.</p>;
  }

  const candidates = getJobCandidates(job.id);

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold">{job.title}</h1>
          <p className="text-muted-foreground">{job.department}</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant={job.status === "open" ? "default" : "secondary"}>
            {job.status}
          </Badge>
          {candidates.length > 0 && (
            <Button
              variant="outline"
              onClick={() => exportCandidatesCSV(candidates, job.title)}
            >
              <Download className="h-4 w-4 mr-2" />
              Export CSV
            </Button>
          )}
          <Button asChild>
            <Link href={`/jobs/${job.id}/upload`}>
              <Upload className="h-4 w-4 mr-2" />
              Upload Resumes
            </Link>
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Job Description</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm whitespace-pre-wrap">{job.description}</p>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Requirements</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-1">
              {job.requirements.map((req) => (
                <Badge key={req}>{req}</Badge>
              ))}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Nice-to-Haves</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-1">
              {job.niceToHaves.map((nice) => (
                <Badge key={nice} variant="secondary">{nice}</Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="table">
        <TabsList>
          <TabsTrigger value="table">Table View</TabsTrigger>
          <TabsTrigger value="pipeline">Pipeline View</TabsTrigger>
        </TabsList>
        <TabsContent value="table">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">
                Candidates ({candidates.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CandidateTable candidates={candidates} />
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="pipeline">
          <CandidatePipeline jobId={job.id} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
