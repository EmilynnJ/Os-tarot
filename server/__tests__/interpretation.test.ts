import { describe, it, expect } from "vitest";
import { generateInterpretation } from "../interpretation/generate";
import { drawSingleCard } from "../tarot/draw";

describe("Tarot Interpretation with Hugging Face", () => {
  it("should generate interpretation for a single card reading", async () => {
    const question = "What should I focus on today?";
    const card = drawSingleCard();

    const interpretation = await generateInterpretation(question, [card]);

    expect(interpretation).toBeDefined();
    expect(interpretation.length).toBeGreaterThan(50);
    expect(interpretation).not.toBe("The cards remain silent at this time.");
  }, 60000); // 60 second timeout for API call

  it("should generate personalized interpretation based on question", async () => {
    const question = "How can I improve my relationships?";
    const card = drawSingleCard();

    const interpretation = await generateInterpretation(question, [card]);

    expect(interpretation).toBeDefined();
    expect(interpretation.length).toBeGreaterThan(50);
    // Should be personalized and not a generic fallback
    expect(interpretation).not.toBe("The cards remain silent at this time.");
  }, 60000);

  it("should handle three-card spread interpretation", async () => {
    const question = "What is my path forward?";
    const cards = [
      { name: "The Fool", upright: true, meaning: "New beginnings", position: "past" },
      { name: "The Magician", upright: true, meaning: "Manifestation", position: "present" },
      { name: "The World", upright: true, meaning: "Completion", position: "future" },
    ];

    const interpretation = await generateInterpretation(question, cards);

    expect(interpretation).toBeDefined();
    expect(interpretation.length).toBeGreaterThan(100);
    expect(interpretation).not.toBe("The cards remain silent at this time.");
  }, 60000);
});
