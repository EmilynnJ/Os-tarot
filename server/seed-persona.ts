import { getDb } from "./db";
import { personaConfigs } from "../drizzle/schema";

/**
 * Seed initial persona configuration for the tarot avatar.
 * Run this script once to populate the persona_configs table.
 */
async function seedPersona() {
  const db = await getDb();
  if (!db) {
    console.error("Database not available. Please check DATABASE_URL.");
    process.exit(1);
  }

  try {
    const toneRules = JSON.stringify([
      "calm",
      "ethereal",
      "grounded",
      "compassionate",
      "spoken-friendly",
      "mystical",
      "gentle",
      "non-judgmental"
    ]);

    await db.insert(personaConfigs).values({
      version: "v1",
      name: "Mystic Oracle Persona",
      toneRules: toneRules,
    }).onDuplicateKeyUpdate({
      set: {
        name: "Mystic Oracle Persona",
        toneRules: toneRules,
      }
    });

    console.log("✓ Persona v1 seeded successfully");
  } catch (error) {
    console.error("Failed to seed persona:", error);
    process.exit(1);
  }

  process.exit(0);
}

seedPersona();
