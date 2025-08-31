import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { text, targetLanguage } = await req.json();

    if (!text) {
      return NextResponse.json(
        { error: "No text to translate" },
        { status: 400 }
      );
    }

    const prompt = `You are a multilingual assistant.
Translate the following text into ${targetLanguage}. 
Only return the translation, nothing else.

Text: """${text}"""
Translation:`;

    const response = await fetch("http://localhost:11434/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "qwen2:7b", // you can also try "aya:8b" if you want stronger Hindi/Arabic/etc
        prompt,
        stream: false,
      }),
    });

    if (!response.ok) {
      throw new Error(`Ollama error: ${response.statusText}`);
    }

    const data = await response.json();
    const translation = data.response?.trim();

    return NextResponse.json({ translation });
  } catch (error: any) {
    console.error("Voice API error:", error);
    return NextResponse.json(
      { error: "Failed to translate voice text" },
      { status: 500 }
    );
  }
}
