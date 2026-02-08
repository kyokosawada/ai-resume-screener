"use client";

import { useHiring } from "@/lib/hiring-store";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Briefcase, Users, Target, UserCheck } from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from "recharts";
import type { CandidateStage } from "@/lib/types";

const STAGE_COLORS: Record<string, string> = {
  applied: "#94a3b8",
  screening: "#60a5fa",
  interview: "#a78bfa",
  offer: "#fbbf24",
  hired: "#34d399",
  rejected: "#f87171",
};

const SCORE_RANGES = [
  { range: "0-20", min: 0, max: 20 },
  { range: "21-40", min: 21, max: 40 },
  { range: "41-60", min: 41, max: 60 },
  { range: "61-80", min: 61, max: 80 },
  { range: "81-100", min: 81, max: 100 },
];

export default function DashboardPage() {
  const { jobs, candidates } = useHiring();

  const openJobs = jobs.filter((j) => j.status === "open").length;
  const totalCandidates = candidates.length;
  const avgMatchScore = candidates.length
    ? Math.round(candidates.reduce((sum, c) => sum + c.matchScore, 0) / candidates.length)
    : 0;
  const inInterview = candidates.filter((c) => c.stage === "interview").length;

  const stageCounts = candidates.reduce<Record<string, number>>((acc, c) => {
    acc[c.stage] = (acc[c.stage] || 0) + 1;
    return acc;
  }, {});

  const stageData = Object.entries(stageCounts).map(([stage, count]) => ({
    stage: stage.charAt(0).toUpperCase() + stage.slice(1),
    count,
    fill: STAGE_COLORS[stage] || "#94a3b8",
  }));

  const scoreDistribution = SCORE_RANGES.map(({ range, min, max }) => ({
    range,
    count: candidates.filter((c) => c.matchScore >= min && c.matchScore <= max).length,
  }));

  const candidatesPerJob = jobs.map((job) => ({
    job: job.title.length > 20 ? job.title.slice(0, 20) + "..." : job.title,
    count: candidates.filter((c) => c.jobId === job.id).length,
  }));

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Open Jobs" value={openJobs} icon={Briefcase} />
        <StatCard title="Total Candidates" value={totalCandidates} icon={Users} />
        <StatCard title="Avg Match Score" value={avgMatchScore} icon={Target} />
        <StatCard title="In Interview" value={inInterview} icon={UserCheck} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Candidates by Stage</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={stageData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="stage" fontSize={12} />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                  {stageData.map((entry, i) => (
                    <Cell key={i} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Match Score Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={scoreDistribution}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="range" fontSize={12} />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="count" fill="#6366f1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Candidates per Job</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={candidatesPerJob}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="job" fontSize={12} />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="count" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function StatCard({
  title,
  value,
  icon: Icon,
}: {
  title: string;
  value: number;
  icon: React.ElementType;
}) {
  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">{title}</p>
            <p className="text-2xl font-bold">{value}</p>
          </div>
          <Icon className="h-8 w-8 text-muted-foreground/50" />
        </div>
      </CardContent>
    </Card>
  );
}
