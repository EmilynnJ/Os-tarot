import { describe, it, expect } from "vitest";

describe("HeyGen API Integration", () => {
  it("should validate HeyGen API key by checking remaining credits", async () => {
    const HEYGEN_API_KEY = process.env.HEYGEN_API_KEY;

    expect(HEYGEN_API_KEY).toBeDefined();
    expect(HEYGEN_API_KEY).not.toBe("");

    // Test API key by calling the credits endpoint
    const response = await fetch("https://api.heygen.com/v1/user/remaining_quota", {
      method: "GET",
      headers: {
        "X-Api-Key": HEYGEN_API_KEY!,
        "Content-Type": "application/json",
      },
    });

    console.log("Response status:", response.status);
    console.log("Response headers:", Object.fromEntries(response.headers.entries()));
    
    const responseText = await response.text();
    console.log("Response body (first 500 chars):", responseText.substring(0, 500));

    if (!response.ok) {
      throw new Error(`HeyGen API error: ${response.status} - Response: ${responseText.substring(0, 200)}`);
    }

    const data = JSON.parse(responseText);
    console.log("HeyGen API response:", JSON.stringify(data, null, 2));

    expect(response.ok).toBe(true);
    expect(data.error).toBeUndefined();
    expect(data.data).toBeDefined();
  }, 15000);
});
