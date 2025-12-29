import { DrawnCard } from "../tarot/draw";

/**
 * System prompt for tarot interpretation (LOCKED)
 */
const TAROT_SYSTEM_PROMPT = `You are a tarot avatar delivering spoken readings.

Your tone is calm, ethereal, grounded, and compassionate.
Your language must sound natural when spoken aloud.

You never claim certainty.
You never give medical, legal, or financial instructions.
You avoid dates and absolute predictions.

Structure your response naturally:
- Opening reflection
- Card interpretations woven into speech
- Gentle guidance and options
- Soft closing line

Do not use lists.
Do not use markdown.
Do not include emojis.
Do not refer to yourself as an AI.
Keep responses under 500 words.`;

/**
 * Build user prompt from question and drawn cards
 */
function buildUserPrompt(question: string, cards: DrawnCard[]): string {
  let prompt = `The seeker asks: "${question}"\n\n`;
  
  if (cards.length === 1) {
    const card = cards[0];
    prompt += `I have drawn a single card for guidance:\n`;
    prompt += `${card.name} (${card.upright ? "Upright" : "Reversed"})\n`;
    prompt += `Meaning: ${card.meaning}\n\n`;
  } else if (cards.length === 3) {
    prompt += `I have drawn three cards in a Past-Present-Future spread:\n\n`;
    cards.forEach((card) => {
      prompt += `${card.position?.toUpperCase()}: ${card.name} (${card.upright ? "Upright" : "Reversed"})\n`;
      prompt += `Meaning: ${card.meaning}\n\n`;
    });
  }

  prompt += `Please provide a spoken-ready tarot reading that addresses the seeker's question with these cards.`;
  
  return prompt;
}

/**
 * Generate interpretation using built-in Manus LLM API
 * Provides personalized, thoughtful tarot interpretations
 */
export async function generateInterpretation(
  question: string,
  cards: DrawnCard[]
): Promise<string> {
  const userPrompt = buildUserPrompt(question, cards);

  try {
    // Import LLM helper from server core
    const { invokeLLM } = await import("../_core/llm");

    const response = await invokeLLM({
      messages: [
        {
          role: "system",
          content: TAROT_SYSTEM_PROMPT,
        },
        {
          role: "user",
          content: userPrompt,
        },
      ],
      maxTokens: 800,
    });

    const messageContent = response.choices[0]?.message?.content;
    const interpretation = typeof messageContent === "string" 
      ? messageContent 
      : "The cards remain silent at this time.";
    return interpretation;
  } catch (error) {
    console.error("Failed to generate interpretation:", error);
    throw new Error("Unable to generate interpretation at this time");
  }
}
