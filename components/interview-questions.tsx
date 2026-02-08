"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import type { InterviewQuestion, Candidate } from "@/lib/types";

const categoryColors: Record<string, string> = {
  technical: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
  behavioral: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300",
  "gap-probing": "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300",
};

interface InterviewQuestionsProps {
  candidate: Candidate;
  questions?: InterviewQuestion[];
  onGenerate: () => void;
}

export function InterviewQuestions({
  candidate,
  questions,
  onGenerate,
}: InterviewQuestionsProps) {
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    await onGenerate();
    setLoading(false);
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-base">Interview Questions</CardTitle>
        {!questions && (
          <Button size="sm" onClick={handleGenerate} disabled={loading}>
            {loading && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
            Generate Questions
          </Button>
        )}
      </CardHeader>
      <CardContent>
        {!questions ? (
          <p className="text-sm text-muted-foreground">
            Click &quot;Generate Questions&quot; to create tailored interview questions for {candidate.name}.
          </p>
        ) : (
          <div className="space-y-3">
            {questions.map((q, i) => (
              <div key={i} className="border rounded-lg p-3 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-medium">{q.question}</p>
                  <Badge className={categoryColors[q.category] || ""} variant="secondary">
                    {q.category}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground">{q.reasoning}</p>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
