import { NextRequest, NextResponse } from "next/server";
import { ai, MODEL } from "@/lib/gemini";
import { rankingSchema } from "@/lib/schemas";
import { zodToJsonSchema } from "zod-to-json-schema";

export const maxDuration = 60;

export async function POST(request: NextRequest) {
  try {
    const { jobDescription, jobRequirements, candidates } = await request.json();

    if (!candidates || candidates.length === 0) {
      return NextResponse.json({ error: "No candidates to rank" }, { status: 400 });
    }

    const candidateProfiles = candidates.map((c: { id: string; name: string; skills: string[]; matchScore: number; summary: string }) =>
      `ID: ${c.id}\nName: ${c.name}\nSkills: ${c.skills.join(", ")}\nMatch Score: ${c.matchScore}\nSummary: ${c.summary}`
    ).join("\n\n---\n\n");

    const prompt = `You are an expert recruiter. Rank the following candidates for this job position based on their qualifications, skills match, and overall fit.

Job Description:
${jobDescription}

Requirements:
${jobRequirements.join(", ")}

Candidates:
${candidateProfiles}

Rank all candidates from best fit (rank 1) to worst fit. Provide clear reasoning for each ranking.`;

    const response = await ai.models.generateContent({
      model: MODEL,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseJsonSchema: zodToJsonSchema(rankingSchema as any),
      },
    });

    const result = rankingSchema.parse(JSON.parse(response.text!));
    return NextResponse.json(result);
  } catch (error) {
    console.error("Rank API error:", error);
    return NextResponse.json({ error: "Failed to rank candidates" }, { status: 500 });
  }
}
