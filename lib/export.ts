import type { Candidate } from "./types";

export function exportCandidatesCSV(candidates: Candidate[], jobTitle?: string) {
  const headers = [
    "Name",
    "Email",
    "Phone",
    "Match Score",
    "Stage",
    "Skills",
    "Summary",
  ];

  const rows = candidates.map((c) => [
    c.name,
    c.email,
    c.phone || "",
    c.matchScore.toString(),
    c.stage,
    c.parsedData.skills.join("; "),
    c.parsedData.summary.replace(/"/g, '""'),
  ]);

  const csvContent = [
    headers.join(","),
    ...rows.map((row) => row.map((cell) => `"${cell}"`).join(",")),
  ].join("\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `candidates${jobTitle ? `-${jobTitle.toLowerCase().replace(/\s+/g, "-")}` : ""}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}
