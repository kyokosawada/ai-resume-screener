import { NextRequest, NextResponse } from "next/server";
import { ai, MODEL } from "@/lib/gemini";
import { interviewQuestionsSchema } from "@/lib/schemas";
import { zodToJsonSchema } from "zod-to-json-schema";

export const maxDuration = 60;

export async function POST(request: NextRequest) {
  try {
    const { candidate, matchScore, matchAnalysis, jobTitle, jobRequirements } = await request.json();

    if (!candidate) {
      return NextResponse.json({ error: "Missing candidate data" }, { status: 400 });
    }

    const prompt = `You are an expert interviewer. Generate 8-10 interview questions for the following candidate applying for the "${jobTitle}" position.

Candidate Profile:
Name: ${candidate.name}
Skills: ${candidate.skills.join(", ")}
Experience: ${candidate.experience.map((e: { title: string; company: string; duration: string; description: string }) => `${e.title} at ${e.company} (${e.duration}): ${e.description}`).join("\n")}
Education: ${candidate.education.map((e: { degree: string; institution: string; year: string }) => `${e.degree} from ${e.institution} (${e.year})`).join("\n")}
Summary: ${candidate.summary}

Match Score: ${matchScore}/100
Match Analysis: ${matchAnalysis}

Job Requirements: ${jobRequirements?.join(", ")}

Generate a mix of:
- Technical questions (to assess depth of listed skills)
- Behavioral questions (to assess soft skills and teamwork)
- Gap-probing questions (to explore skill gaps or experience weaknesses)

Each question should include the reasoning for why it was chosen based on this specific candidate's profile.`;

    const response = await ai.models.generateContent({
      model: MODEL,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseJsonSchema: zodToJsonSchema(interviewQuestionsSchema as any),
      },
    });

    const result = interviewQuestionsSchema.parse(JSON.parse(response.text!));
    return NextResponse.json(result);
  } catch (error) {
    console.error("Interview questions API error:", error);
    return NextResponse.json({ error: "Failed to generate interview questions" }, { status: 500 });
  }
}
