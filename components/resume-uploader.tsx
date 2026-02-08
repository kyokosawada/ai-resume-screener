"use client";

import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Upload, FileText, Loader2, CheckCircle, XCircle } from "lucide-react";
import type { ParsedResume } from "@/lib/types";

interface UploadResult {
  fileName: string;
  status: "pending" | "uploading" | "parsing" | "matching" | "done" | "error";
  parsedData?: ParsedResume;
  resumeText?: string;
  matchScore?: number;
  matchAnalysis?: string;
  error?: string;
}

interface ResumeUploaderProps {
  jobId: string;
  jobRequirements: string[];
  jobDescription: string;
  onCandidateReady: (data: {
    parsedData: ParsedResume;
    resumeText: string;
    matchScore: number;
    matchAnalysis: string;
  }) => void;
}

export function ResumeUploader({
  jobId,
  jobRequirements,
  jobDescription,
  onCandidateReady,
}: ResumeUploaderProps) {
  const [results, setResults] = useState<UploadResult[]>([]);

  const updateResult = (fileName: string, updates: Partial<UploadResult>) => {
    setResults((prev) =>
      prev.map((r) => (r.fileName === fileName ? { ...r, ...updates } : r))
    );
  };

  const processFile = async (file: File) => {
    const fileName = file.name;

    updateResult(fileName, { status: "uploading" });

    try {
      // Step 1: Parse resume
      updateResult(fileName, { status: "parsing" });
      const formData = new FormData();
      formData.append("file", file);

      const parseRes = await fetch("/api/parse-resume", {
        method: "POST",
        body: formData,
      });

      if (!parseRes.ok) {
        const err = await parseRes.json();
        throw new Error(err.error || "Failed to parse resume");
      }

      const { parsedData, resumeText } = await parseRes.json();
      updateResult(fileName, { parsedData, resumeText });

      // Step 2: Match against job
      updateResult(fileName, { status: "matching" });
      const matchRes = await fetch("/api/match", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          requirements: jobRequirements,
          description: jobDescription,
          parsedResume: parsedData,
        }),
      });

      if (!matchRes.ok) {
        throw new Error("Failed to compute match score");
      }

      const matchResult = await matchRes.json();
      updateResult(fileName, {
        status: "done",
        matchScore: matchResult.score,
        matchAnalysis: matchResult.assessment,
      });

      onCandidateReady({
        parsedData,
        resumeText,
        matchScore: matchResult.score,
        matchAnalysis: matchResult.assessment,
      });
    } catch (error) {
      updateResult(fileName, {
        status: "error",
        error: error instanceof Error ? error.message : "Unknown error",
      });
    }
  };

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const newResults: UploadResult[] = acceptedFiles.map((f) => ({
      fileName: f.name,
      status: "pending" as const,
    }));
    setResults((prev) => [...prev, ...newResults]);

    acceptedFiles.forEach((file) => processFile(file));
  }, [jobId, jobRequirements, jobDescription]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "application/pdf": [".pdf"] },
    multiple: true,
  });

  return (
    <div className="space-y-4">
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
          isDragActive
            ? "border-primary bg-primary/5"
            : "border-muted-foreground/25 hover:border-primary/50"
        }`}
      >
        <input {...getInputProps()} />
        <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
        <p className="text-sm font-medium">
          {isDragActive ? "Drop PDF files here..." : "Drag & drop PDF resumes, or click to browse"}
        </p>
        <p className="text-xs text-muted-foreground mt-1">
          Supports multiple PDF files
        </p>
      </div>

      {results.length > 0 && (
        <div className="space-y-2">
          {results.map((result) => (
            <Card key={result.fileName}>
              <CardContent className="pt-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <FileText className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium">{result.fileName}</p>
                    {result.parsedData && (
                      <p className="text-xs text-muted-foreground">
                        {result.parsedData.name} — {result.parsedData.skills.length} skills detected
                      </p>
                    )}
                    {result.error && (
                      <p className="text-xs text-red-500">{result.error}</p>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {result.status === "done" && result.matchScore !== undefined && (
                    <Badge variant="outline">Score: {result.matchScore}</Badge>
                  )}
                  <StatusIndicator status={result.status} />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

function StatusIndicator({ status }: { status: UploadResult["status"] }) {
  switch (status) {
    case "pending":
      return <Badge variant="secondary">Pending</Badge>;
    case "uploading":
    case "parsing":
      return (
        <Badge variant="secondary" className="gap-1">
          <Loader2 className="h-3 w-3 animate-spin" />
          Parsing...
        </Badge>
      );
    case "matching":
      return (
        <Badge variant="secondary" className="gap-1">
          <Loader2 className="h-3 w-3 animate-spin" />
          Matching...
        </Badge>
      );
    case "done":
      return (
        <Badge variant="default" className="gap-1 bg-green-600">
          <CheckCircle className="h-3 w-3" />
          Done
        </Badge>
      );
    case "error":
      return (
        <Badge variant="destructive" className="gap-1">
          <XCircle className="h-3 w-3" />
          Error
        </Badge>
      );
  }
}
