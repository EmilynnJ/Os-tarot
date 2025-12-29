import { describe, it, expect } from "vitest";
import { drawCards, drawSingleCard, drawThreeCardSpread } from "../tarot/draw";
import { TAROT_DECK } from "../tarot/cards";

describe("Tarot Card Engine", () => {
  describe("drawSingleCard", () => {
    it("should draw a single card", () => {
      const card = drawSingleCard();
      
      expect(card).toBeDefined();
      expect(card.name).toBeDefined();
      expect(typeof card.upright).toBe("boolean");
      expect(card.meaning).toBeDefined();
    });

    it("should draw a card from the deck", () => {
      const card = drawSingleCard();
      const cardNames = TAROT_DECK.map(c => c.name);
      
      expect(cardNames).toContain(card.name);
    });

    it("should include correct meaning based on orientation", () => {
      const card = drawSingleCard();
      const deckCard = TAROT_DECK.find(c => c.name === card.name);
      
      expect(deckCard).toBeDefined();
      if (card.upright) {
        expect(card.meaning).toBe(deckCard!.uprightMeaning);
      } else {
        expect(card.meaning).toBe(deckCard!.reversedMeaning);
      }
    });
  });

  describe("drawThreeCardSpread", () => {
    it("should draw exactly three cards", () => {
      const cards = drawThreeCardSpread();
      
      expect(cards).toHaveLength(3);
    });

    it("should have correct positions", () => {
      const cards = drawThreeCardSpread();
      
      expect(cards[0].position).toBe("past");
      expect(cards[1].position).toBe("present");
      expect(cards[2].position).toBe("future");
    });

    it("should draw unique cards", () => {
      const cards = drawThreeCardSpread();
      const names = cards.map(c => c.name);
      const uniqueNames = new Set(names);
      
      expect(uniqueNames.size).toBe(3);
    });

    it("should have valid meanings for each card", () => {
      const cards = drawThreeCardSpread();
      
      cards.forEach(card => {
        expect(card.name).toBeDefined();
        expect(card.meaning).toBeDefined();
        expect(typeof card.upright).toBe("boolean");
      });
    });
  });

  describe("drawCards", () => {
    it("should draw single card when spreadType is 'single'", () => {
      const cards = drawCards("single");
      
      expect(cards).toHaveLength(1);
      expect(cards[0].position).toBeUndefined();
    });

    it("should draw three cards when spreadType is 'three-card'", () => {
      const cards = drawCards("three-card");
      
      expect(cards).toHaveLength(3);
      expect(cards[0].position).toBe("past");
      expect(cards[1].position).toBe("present");
      expect(cards[2].position).toBe("future");
    });

    it("should throw error for unknown spread type", () => {
      expect(() => drawCards("invalid" as any)).toThrow("Unknown spread type");
    });
  });

  describe("Tarot Deck", () => {
    it("should have 78 cards total", () => {
      expect(TAROT_DECK).toHaveLength(78);
    });

    it("should have 22 major arcana cards", () => {
      const majorArcana = TAROT_DECK.filter(c => c.arcana === "major");
      expect(majorArcana).toHaveLength(22);
    });

    it("should have 56 minor arcana cards", () => {
      const minorArcana = TAROT_DECK.filter(c => c.arcana === "minor");
      expect(minorArcana).toHaveLength(56);
    });

    it("should have 14 cards per suit", () => {
      const suits = ["wands", "cups", "swords", "pentacles"];
      
      suits.forEach(suit => {
        const suitCards = TAROT_DECK.filter(c => c.suit === suit);
        expect(suitCards).toHaveLength(14);
      });
    });

    it("should have upright and reversed meanings for all cards", () => {
      TAROT_DECK.forEach(card => {
        expect(card.name).toBeDefined();
        expect(card.uprightMeaning).toBeDefined();
        expect(card.reversedMeaning).toBeDefined();
        expect(card.uprightMeaning.length).toBeGreaterThan(0);
        expect(card.reversedMeaning.length).toBeGreaterThan(0);
      });
    });
  });
});
