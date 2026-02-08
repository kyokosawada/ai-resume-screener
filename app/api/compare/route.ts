import { NextRequest, NextResponse } from "next/server";
import { ai, MODEL } from "@/lib/gemini";
import { comparisonSchema } from "@/lib/schemas";
import { zodToJsonSchema } from "zod-to-json-schema";

export const maxDuration = 60;

export async function POST(request: NextRequest) {
  try {
    const { candidates, jobDescription, jobRequirements } = await request.json();

    if (!candidates || candidates.length < 2) {
      return NextResponse.json({ error: "Need at least 2 candidates to compare" }, { status: 400 });
    }

    const candidateProfiles = candidates.map((c: { name: string; skills: string[]; experience: { title: string; company: string; duration: string; description: string }[]; matchScore: number; summary: string }) =>
      `Name: ${c.name}\nSkills: ${c.skills.join(", ")}\nMatch Score: ${c.matchScore}/100\nExperience: ${c.experience.map(e => `${e.title} at ${e.company} (${e.duration})`).join(", ")}\nSummary: ${c.summary}`
    ).join("\n\n---\n\n");

    const prompt = `You are an expert recruiter. Compare the following candidates for this position and provide a detailed comparison.

Job Description:
${jobDescription}

Requirements:
${jobRequirements.join(", ")}

Candidates:
${candidateProfiles}

Provide:
1. A summary of the comparison
2. A list of comparison criteria (e.g., Technical Skills, Experience Level, Culture Fit, Growth Potential) with a rating for each candidate
3. Your recommendation for which candidate is the best fit and why`;

    const response = await ai.models.generateContent({
      model: MODEL,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseJsonSchema: zodToJsonSchema(comparisonSchema as any),
      },
    });

    const result = comparisonSchema.parse(JSON.parse(response.text!));
    return NextResponse.json(result);
  } catch (error) {
    console.error("Compare API error:", error);
    return NextResponse.json({ error: "Failed to compare candidates" }, { status: 500 });
  }
}
