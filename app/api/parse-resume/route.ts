import { NextRequest, NextResponse } from "next/server";
import { ai, MODEL } from "@/lib/gemini";
import { parsedResumeSchema } from "@/lib/schemas";
import { zodToJsonSchema } from "zod-to-json-schema";
import pdf from "pdf-parse";

export const maxDuration = 60;

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const pdfData = await pdf(buffer);
    const resumeText = pdfData.text;

    if (!resumeText.trim()) {
      return NextResponse.json({ error: "Could not extract text from PDF" }, { status: 400 });
    }

    const response = await ai.models.generateContent({
      model: MODEL,
      contents: `Parse the following resume text and extract structured information. Be thorough with skills extraction.\n\nResume Text:\n${resumeText}`,
      config: {
        responseMimeType: "application/json",
        responseJsonSchema: zodToJsonSchema(parsedResumeSchema),
      },
    });

    const parsed = parsedResumeSchema.parse(JSON.parse(response.text!));

    return NextResponse.json({ parsedData: parsed, resumeText });
  } catch (error) {
    console.error("Parse resume error:", error);
    return NextResponse.json({ error: "Failed to parse resume" }, { status: 500 });
  }
}
