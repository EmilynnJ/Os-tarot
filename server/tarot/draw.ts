import { randomBytes } from "crypto";
import { TAROT_DECK } from "./cards";

export interface DrawnCard {
  name: string;
  position?: string; // For three-card spread: "past", "present", "future"
  upright: boolean;
  meaning: string;
}

export type SpreadType = "single" | "three-card";

/**
 * Crypto-secure shuffle using Fisher-Yates algorithm
 */
function cryptoShuffle<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    // Generate cryptographically secure random index
    const randomBuffer = randomBytes(4);
    const randomValue = randomBuffer.readUInt32BE(0);
    const j = randomValue % (i + 1);
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

/**
 * Determine if card is upright or reversed (50/50 chance)
 */
function isUpright(): boolean {
  const randomBuffer = randomBytes(1);
  return randomBuffer[0] < 128;
}

/**
 * Draw a single tarot card
 */
export function drawSingleCard(): DrawnCard {
  const shuffled = cryptoShuffle(TAROT_DECK);
  const card = shuffled[0];
  const upright = isUpright();

  return {
    name: card.name,
    upright,
    meaning: upright ? card.uprightMeaning : card.reversedMeaning,
  };
}

/**
 * Draw three cards for Past-Present-Future spread
 */
export function drawThreeCardSpread(): DrawnCard[] {
  const shuffled = cryptoShuffle(TAROT_DECK);
  const positions = ["past", "present", "future"];

  return shuffled.slice(0, 3).map((card, index) => {
    const upright = isUpright();
    return {
      name: card.name,
      position: positions[index],
      upright,
      meaning: upright ? card.uprightMeaning : card.reversedMeaning,
    };
  });
}

/**
 * Draw cards based on spread type
 */
export function drawCards(spreadType: SpreadType): DrawnCard[] {
  if (spreadType === "single") {
    return [drawSingleCard()];
  } else if (spreadType === "three-card") {
    return drawThreeCardSpread();
  }
  throw new Error(`Unknown spread type: ${spreadType}`);
}
