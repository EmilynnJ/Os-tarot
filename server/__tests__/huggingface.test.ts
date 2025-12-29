import { describe, it, expect } from "vitest";

describe("Hugging Face API Integration", () => {
  it("should validate Hugging Face API key", async () => {
    const HF_API_KEY = process.env.HUGGINGFACE_API_KEY;
    
    expect(HF_API_KEY).toBeDefined();
    expect(HF_API_KEY).not.toBe("");

    // Test API key with a simple model info request
    const response = await fetch(
      "https://api-inference.huggingface.co/models/moonshotai/Kimi-K2-Thinking",
      {
        method: "GET",
        headers: {
          "Authorization": `Bearer ${HF_API_KEY}`,
        },
      }
    );

    expect(response.status).not.toBe(401); // Should not be unauthorized
    expect(response.status).not.toBe(403); // Should not be forbidden
  }, 30000); // 30 second timeout for API call
});
