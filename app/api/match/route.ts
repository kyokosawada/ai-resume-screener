import { NextRequest, NextResponse } from "next/server";
import { ai, MODEL } from "@/lib/gemini";
import { matchResultSchema } from "@/lib/schemas";
import { zodToJsonSchema } from "zod-to-json-schema";

export const maxDuration = 60;

export async function POST(request: NextRequest) {
  try {
    const { requirements, description, parsedResume } = await request.json();

    if (!requirements || !parsedResume) {
      return NextResponse.json({ error: "Missing requirements or parsedResume" }, { status: 400 });
    }

    const prompt = `You are an expert HR analyst. Compare the following candidate's resume against the job requirements and provide a match assessment.

Job Description:
${description}

Job Requirements:
${requirements.join(", ")}

Candidate Profile:
Name: ${parsedResume.name}
Skills: ${parsedResume.skills.join(", ")}
Experience: ${parsedResume.experience.map((e: { title: string; company: string; duration: string; description: string }) => `${e.title} at ${e.company} (${e.duration}): ${e.description}`).join("\n")}
Education: ${parsedResume.education.map((e: { degree: string; institution: string; year: string }) => `${e.degree} from ${e.institution} (${e.year})`).join("\n")}
Summary: ${parsedResume.summary}

Provide:
1. A match score from 0-100
2. List of matched skills (skills the candidate has that match requirements)
3. List of missing skills (required skills the candidate lacks)
4. A brief assessment paragraph`;

    const response = await ai.models.generateContent({
      model: MODEL,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseJsonSchema: zodToJsonSchema(matchResultSchema as any),
      },
    });

    const result = matchResultSchema.parse(JSON.parse(response.text!));
    return NextResponse.json(result);
  } catch (error) {
    console.error("Match API error:", error);
    return NextResponse.json({ error: "Failed to compute match" }, { status: 500 });
  }
}
