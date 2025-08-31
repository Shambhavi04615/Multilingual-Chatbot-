import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { message } = await req.json();

    const response = await fetch("http://localhost:11434/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "qwen2:7b", // or "aya:8b", or "mistral"
        prompt: `You are a multilingual assistant. 
        Always reply in the same language as the user.
        User: ${message}
        Assistant:`,
        stream: false,
      }),
    });

    const data = await response.json();
    const finalReply = data.response.trim();

    return NextResponse.json({ reply: finalReply });
  } catch (error: any) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      { error: "Failed to get response from Ollama" },
      { status: 500 }
    );
  }
}
