import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { FileText, Target, BarChart3, MessageSquare } from "lucide-react";

const features = [
  {
    icon: FileText,
    title: "Resume Parsing",
    description: "Upload PDF resumes and let AI extract skills, experience, education, and contact information automatically.",
  },
  {
    icon: Target,
    title: "Skill Matching",
    description: "AI compares candidate profiles against job requirements and scores them on a 0-100 scale with detailed gap analysis.",
  },
  {
    icon: BarChart3,
    title: "Candidate Ranking",
    description: "Rank all candidates for a position with AI-generated reasoning to help you make data-driven hiring decisions.",
  },
  {
    icon: MessageSquare,
    title: "Interview Questions",
    description: "Generate tailored interview questions based on each candidate's strengths, weaknesses, and skill gaps.",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col items-center">
      <section className="py-16 text-center max-w-3xl">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-4">
          AI-Powered Resume Screening
        </h1>
        <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
          Paste a job description, upload resumes. AI does the screening — matching candidates to requirements, ranking them, and generating interview questions.
        </p>
        <div className="flex gap-4 justify-center">
          <Button asChild size="lg">
            <Link href="/dashboard">Try Demo</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/jobs">View Jobs</Link>
          </Button>
        </div>
      </section>

      <section className="w-full max-w-5xl pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feature) => (
            <Card key={feature.title}>
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <div className="rounded-lg bg-primary/10 p-2">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
