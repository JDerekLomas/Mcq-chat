import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || "",
});

export async function POST(req: NextRequest) {
  try {
    const { messages, selectedOption } = await req.json();

    // Build the conversation history
    const conversationMessages = messages.map((msg: any) => ({
      role: msg.role,
      content: msg.content,
    }));

    // If there's a selected option, add it to the conversation
    if (selectedOption) {
      conversationMessages.push({
        role: "user",
        content: `I selected: ${selectedOption}`,
      });
    }

    // Call Claude API
    const response = await anthropic.messages.create({
      model: "claude-3-5-sonnet-20241022",
      max_tokens: 1024,
      messages: conversationMessages,
    });

    const assistantMessage = response.content[0];
    const text = assistantMessage.type === "text" ? assistantMessage.text : "";

    // Parse MCQ options from the response
    // Format expected: Options can be in the format "A) option1" or "1. option1" or just bullet points
    const mcqOptions = parseMCQOptions(text);

    return NextResponse.json({
      message: text,
      options: mcqOptions,
    });
  } catch (error: any) {
    console.error("Error calling Anthropic API:", error);
    return NextResponse.json(
      { error: error.message || "An error occurred" },
      { status: 500 }
    );
  }
}

function parseMCQOptions(text: string): string[] {
  const lines = text.split("\n");
  const options: string[] = [];

  for (const line of lines) {
    const trimmed = line.trim();
    // Match patterns like "A) ", "1. ", "- ", "* ", etc.
    const match = trimmed.match(
      /^(?:[A-Za-z]\)|[0-9]+\.|\-|\*|\•)\s*(.+)$/
    );
    if (match && match[1]) {
      options.push(match[1].trim());
    }
  }

  // Only return options if we found at least 2 (indicating it's likely an MCQ)
  return options.length >= 2 ? options : [];
}
