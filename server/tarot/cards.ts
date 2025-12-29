/**
 * Complete tarot deck with 78 cards (22 Major Arcana + 56 Minor Arcana)
 */

export interface TarotCard {
  name: string;
  arcana: "major" | "minor";
  suit?: "wands" | "cups" | "swords" | "pentacles";
  uprightMeaning: string;
  reversedMeaning: string;
}

export const TAROT_DECK: TarotCard[] = [
  // Major Arcana (0-21)
  {
    name: "The Fool",
    arcana: "major",
    uprightMeaning: "New beginnings, innocence, spontaneity, free spirit",
    reversedMeaning: "Recklessness, taken advantage of, inconsideration"
  },
  {
    name: "The Magician",
    arcana: "major",
    uprightMeaning: "Manifestation, resourcefulness, power, inspired action",
    reversedMeaning: "Manipulation, poor planning, untapped talents"
  },
  {
    name: "The High Priestess",
    arcana: "major",
    uprightMeaning: "Intuition, sacred knowledge, divine feminine, subconscious mind",
    reversedMeaning: "Secrets, disconnected from intuition, withdrawal"
  },
  {
    name: "The Empress",
    arcana: "major",
    uprightMeaning: "Femininity, beauty, nature, nurturing, abundance",
    reversedMeaning: "Creative block, dependence on others"
  },
  {
    name: "The Emperor",
    arcana: "major",
    uprightMeaning: "Authority, establishment, structure, father figure",
    reversedMeaning: "Domination, excessive control, lack of discipline"
  },
  {
    name: "The Hierophant",
    arcana: "major",
    uprightMeaning: "Spiritual wisdom, religious beliefs, conformity, tradition",
    reversedMeaning: "Personal beliefs, freedom, challenging the status quo"
  },
  {
    name: "The Lovers",
    arcana: "major",
    uprightMeaning: "Love, harmony, relationships, values alignment, choices",
    reversedMeaning: "Self-love, disharmony, imbalance, misalignment of values"
  },
  {
    name: "The Chariot",
    arcana: "major",
    uprightMeaning: "Control, willpower, success, action, determination",
    reversedMeaning: "Self-discipline, opposition, lack of direction"
  },
  {
    name: "Strength",
    arcana: "major",
    uprightMeaning: "Strength, courage, persuasion, influence, compassion",
    reversedMeaning: "Inner strength, self-doubt, low energy, raw emotion"
  },
  {
    name: "The Hermit",
    arcana: "major",
    uprightMeaning: "Soul-searching, introspection, being alone, inner guidance",
    reversedMeaning: "Isolation, loneliness, withdrawal"
  },
  {
    name: "Wheel of Fortune",
    arcana: "major",
    uprightMeaning: "Good luck, karma, life cycles, destiny, turning point",
    reversedMeaning: "Bad luck, resistance to change, breaking cycles"
  },
  {
    name: "Justice",
    arcana: "major",
    uprightMeaning: "Justice, fairness, truth, cause and effect, law",
    reversedMeaning: "Unfairness, lack of accountability, dishonesty"
  },
  {
    name: "The Hanged Man",
    arcana: "major",
    uprightMeaning: "Pause, surrender, letting go, new perspectives",
    reversedMeaning: "Delays, resistance, stalling, indecision"
  },
  {
    name: "Death",
    arcana: "major",
    uprightMeaning: "Endings, change, transformation, transition",
    reversedMeaning: "Resistance to change, personal transformation, inner purging"
  },
  {
    name: "Temperance",
    arcana: "major",
    uprightMeaning: "Balance, moderation, patience, purpose",
    reversedMeaning: "Imbalance, excess, self-healing, re-alignment"
  },
  {
    name: "The Devil",
    arcana: "major",
    uprightMeaning: "Shadow self, attachment, addiction, restriction, sexuality",
    reversedMeaning: "Releasing limiting beliefs, exploring dark thoughts, detachment"
  },
  {
    name: "The Tower",
    arcana: "major",
    uprightMeaning: "Sudden change, upheaval, chaos, revelation, awakening",
    reversedMeaning: "Personal transformation, fear of change, averting disaster"
  },
  {
    name: "The Star",
    arcana: "major",
    uprightMeaning: "Hope, faith, purpose, renewal, spirituality",
    reversedMeaning: "Lack of faith, despair, self-trust, disconnection"
  },
  {
    name: "The Moon",
    arcana: "major",
    uprightMeaning: "Illusion, fear, anxiety, subconscious, intuition",
    reversedMeaning: "Release of fear, repressed emotion, inner confusion"
  },
  {
    name: "The Sun",
    arcana: "major",
    uprightMeaning: "Positivity, fun, warmth, success, vitality",
    reversedMeaning: "Inner child, feeling down, overly optimistic"
  },
  {
    name: "Judgement",
    arcana: "major",
    uprightMeaning: "Judgement, rebirth, inner calling, absolution",
    reversedMeaning: "Self-doubt, inner critic, ignoring the call"
  },
  {
    name: "The World",
    arcana: "major",
    uprightMeaning: "Completion, integration, accomplishment, travel",
    reversedMeaning: "Seeking personal closure, short-cuts, delays"
  },

  // Minor Arcana - Wands
  {
    name: "Ace of Wands",
    arcana: "minor",
    suit: "wands",
    uprightMeaning: "Inspiration, new opportunities, growth, potential",
    reversedMeaning: "Emerging ideas, lack of direction, distractions"
  },
  {
    name: "Two of Wands",
    arcana: "minor",
    suit: "wands",
    uprightMeaning: "Future planning, progress, decisions, discovery",
    reversedMeaning: "Personal goals, inner alignment, fear of unknown"
  },
  {
    name: "Three of Wands",
    arcana: "minor",
    suit: "wands",
    uprightMeaning: "Progress, expansion, foresight, overseas opportunities",
    reversedMeaning: "Playing small, lack of foresight, unexpected delays"
  },
  {
    name: "Four of Wands",
    arcana: "minor",
    suit: "wands",
    uprightMeaning: "Celebration, joy, harmony, relaxation, homecoming",
    reversedMeaning: "Personal celebration, inner harmony, conflict with others"
  },
  {
    name: "Five of Wands",
    arcana: "minor",
    suit: "wands",
    uprightMeaning: "Conflict, disagreements, competition, tension",
    reversedMeaning: "Inner conflict, conflict avoidance, tension release"
  },
  {
    name: "Six of Wands",
    arcana: "minor",
    suit: "wands",
    uprightMeaning: "Success, public recognition, progress, self-confidence",
    reversedMeaning: "Private achievement, personal definition of success, fall from grace"
  },
  {
    name: "Seven of Wands",
    arcana: "minor",
    suit: "wands",
    uprightMeaning: "Challenge, competition, protection, perseverance",
    reversedMeaning: "Exhaustion, giving up, overwhelmed"
  },
  {
    name: "Eight of Wands",
    arcana: "minor",
    suit: "wands",
    uprightMeaning: "Movement, fast paced change, action, alignment",
    reversedMeaning: "Delays, frustration, resisting change, internal alignment"
  },
  {
    name: "Nine of Wands",
    arcana: "minor",
    suit: "wands",
    uprightMeaning: "Resilience, courage, persistence, test of faith",
    reversedMeaning: "Inner resources, struggle, overwhelm, defensive"
  },
  {
    name: "Ten of Wands",
    arcana: "minor",
    suit: "wands",
    uprightMeaning: "Burden, extra responsibility, hard work, completion",
    reversedMeaning: "Doing it all, carrying the burden, delegation, release"
  },
  {
    name: "Page of Wands",
    arcana: "minor",
    suit: "wands",
    uprightMeaning: "Inspiration, ideas, discovery, limitless potential",
    reversedMeaning: "Newly-formed ideas, redirecting energy, self-limiting beliefs"
  },
  {
    name: "Knight of Wands",
    arcana: "minor",
    suit: "wands",
    uprightMeaning: "Energy, passion, inspired action, adventure, impulsiveness",
    reversedMeaning: "Passion project, haste, scattered energy, delays"
  },
  {
    name: "Queen of Wands",
    arcana: "minor",
    suit: "wands",
    uprightMeaning: "Courage, confidence, independence, social butterfly, determination",
    reversedMeaning: "Self-respect, self-confidence, introverted, re-establish sense of self"
  },
  {
    name: "King of Wands",
    arcana: "minor",
    suit: "wands",
    uprightMeaning: "Natural-born leader, vision, entrepreneur, honour",
    reversedMeaning: "Impulsiveness, haste, ruthless, high expectations"
  },

  // Minor Arcana - Cups
  {
    name: "Ace of Cups",
    arcana: "minor",
    suit: "cups",
    uprightMeaning: "Love, new relationships, compassion, creativity",
    reversedMeaning: "Self-love, intuition, repressed emotions"
  },
  {
    name: "Two of Cups",
    arcana: "minor",
    suit: "cups",
    uprightMeaning: "Unified love, partnership, mutual attraction",
    reversedMeaning: "Self-love, break-ups, disharmony, distrust"
  },
  {
    name: "Three of Cups",
    arcana: "minor",
    suit: "cups",
    uprightMeaning: "Celebration, friendship, creativity, collaborations",
    reversedMeaning: "Independence, alone time, hardcore partying, 'three's a crowd'"
  },
  {
    name: "Four of Cups",
    arcana: "minor",
    suit: "cups",
    uprightMeaning: "Meditation, contemplation, apathy, reevaluation",
    reversedMeaning: "Retreat, withdrawal, checking in for alignment"
  },
  {
    name: "Five of Cups",
    arcana: "minor",
    suit: "cups",
    uprightMeaning: "Regret, failure, disappointment, pessimism",
    reversedMeaning: "Personal setbacks, self-forgiveness, moving on"
  },
  {
    name: "Six of Cups",
    arcana: "minor",
    suit: "cups",
    uprightMeaning: "Revisiting the past, childhood memories, innocence, joy",
    reversedMeaning: "Living in the past, forgiveness, lacking playfulness"
  },
  {
    name: "Seven of Cups",
    arcana: "minor",
    suit: "cups",
    uprightMeaning: "Opportunities, choices, wishful thinking, illusion",
    reversedMeaning: "Alignment, personal values, overwhelmed by choices"
  },
  {
    name: "Eight of Cups",
    arcana: "minor",
    suit: "cups",
    uprightMeaning: "Disappointment, abandonment, withdrawal, escapism",
    reversedMeaning: "Trying one more time, indecision, aimless drifting"
  },
  {
    name: "Nine of Cups",
    arcana: "minor",
    suit: "cups",
    uprightMeaning: "Contentment, satisfaction, gratitude, wish come true",
    reversedMeaning: "Inner happiness, materialism, dissatisfaction"
  },
  {
    name: "Ten of Cups",
    arcana: "minor",
    suit: "cups",
    uprightMeaning: "Divine love, blissful relationships, harmony, alignment",
    reversedMeaning: "Disconnection, misaligned values, struggling relationships"
  },
  {
    name: "Page of Cups",
    arcana: "minor",
    suit: "cups",
    uprightMeaning: "Creative opportunities, intuitive messages, curiosity, possibility",
    reversedMeaning: "New ideas, doubting intuition, creative blocks"
  },
  {
    name: "Knight of Cups",
    arcana: "minor",
    suit: "cups",
    uprightMeaning: "Creativity, romance, charm, imagination, beauty",
    reversedMeaning: "Overactive imagination, unrealistic, jealous, moody"
  },
  {
    name: "Queen of Cups",
    arcana: "minor",
    suit: "cups",
    uprightMeaning: "Compassionate, caring, emotionally stable, intuitive, in flow",
    reversedMeaning: "Inner feelings, self-care, self-love, co-dependency"
  },
  {
    name: "King of Cups",
    arcana: "minor",
    suit: "cups",
    uprightMeaning: "Emotionally balanced, compassionate, diplomatic",
    reversedMeaning: "Self-compassion, inner feelings, moodiness, emotionally manipulative"
  },

  // Minor Arcana - Swords
  {
    name: "Ace of Swords",
    arcana: "minor",
    suit: "swords",
    uprightMeaning: "Breakthroughs, new ideas, mental clarity, success",
    reversedMeaning: "Inner clarity, re-thinking an idea, clouded judgement"
  },
  {
    name: "Two of Swords",
    arcana: "minor",
    suit: "swords",
    uprightMeaning: "Difficult decisions, weighing up options, an impasse, avoidance",
    reversedMeaning: "Indecision, confusion, information overload, stalemate"
  },
  {
    name: "Three of Swords",
    arcana: "minor",
    suit: "swords",
    uprightMeaning: "Heartbreak, emotional pain, sorrow, grief, hurt",
    reversedMeaning: "Negative self-talk, releasing pain, optimism, forgiveness"
  },
  {
    name: "Four of Swords",
    arcana: "minor",
    suit: "swords",
    uprightMeaning: "Rest, relaxation, meditation, contemplation, recuperation",
    reversedMeaning: "Exhaustion, burn-out, deep contemplation, stagnation"
  },
  {
    name: "Five of Swords",
    arcana: "minor",
    suit: "swords",
    uprightMeaning: "Conflict, disagreements, competition, defeat, winning at all costs",
    reversedMeaning: "Reconciliation, making amends, past resentment"
  },
  {
    name: "Six of Swords",
    arcana: "minor",
    suit: "swords",
    uprightMeaning: "Transition, change, rite of passage, releasing baggage",
    reversedMeaning: "Personal transition, resistance to change, unfinished business"
  },
  {
    name: "Seven of Swords",
    arcana: "minor",
    suit: "swords",
    uprightMeaning: "Betrayal, deception, getting away with something, acting strategically",
    reversedMeaning: "Imposter syndrome, self-deceit, keeping secrets"
  },
  {
    name: "Eight of Swords",
    arcana: "minor",
    suit: "swords",
    uprightMeaning: "Negative thoughts, self-imposed restriction, imprisonment, victim mentality",
    reversedMeaning: "Self-limiting beliefs, inner critic, releasing negative thoughts"
  },
  {
    name: "Nine of Swords",
    arcana: "minor",
    suit: "swords",
    uprightMeaning: "Anxiety, worry, fear, depression, nightmares",
    reversedMeaning: "Inner turmoil, deep-seated fears, secrets, releasing worry"
  },
  {
    name: "Ten of Swords",
    arcana: "minor",
    suit: "swords",
    uprightMeaning: "Painful endings, deep wounds, betrayal, loss, crisis",
    reversedMeaning: "Recovery, regeneration, resisting an inevitable end"
  },
  {
    name: "Page of Swords",
    arcana: "minor",
    suit: "swords",
    uprightMeaning: "New ideas, curiosity, thirst for knowledge, new ways of communicating",
    reversedMeaning: "Self-expression, all talk and no action, haphazard action"
  },
  {
    name: "Knight of Swords",
    arcana: "minor",
    suit: "swords",
    uprightMeaning: "Ambitious, action-oriented, driven to succeed, fast-thinking",
    reversedMeaning: "Restless, unfocused, impulsive, burn-out"
  },
  {
    name: "Queen of Swords",
    arcana: "minor",
    suit: "swords",
    uprightMeaning: "Independent, unbiased judgement, clear boundaries, direct communication",
    reversedMeaning: "Overly-emotional, easily influenced, bitchy, cold-hearted"
  },
  {
    name: "King of Swords",
    arcana: "minor",
    suit: "swords",
    uprightMeaning: "Mental clarity, intellectual power, authority, truth",
    reversedMeaning: "Quiet power, inner truth, misuse of power, manipulation"
  },

  // Minor Arcana - Pentacles
  {
    name: "Ace of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    uprightMeaning: "A new financial or career opportunity, manifestation, abundance",
    reversedMeaning: "Lost opportunity, lack of planning and foresight"
  },
  {
    name: "Two of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    uprightMeaning: "Multiple priorities, time management, prioritisation, adaptability",
    reversedMeaning: "Over-committed, disorganisation, reprioritisation"
  },
  {
    name: "Three of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    uprightMeaning: "Teamwork, collaboration, learning, implementation",
    reversedMeaning: "Disharmony, misalignment, working alone"
  },
  {
    name: "Four of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    uprightMeaning: "Saving money, security, conservatism, scarcity, control",
    reversedMeaning: "Over-spending, greed, self-protection"
  },
  {
    name: "Five of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    uprightMeaning: "Financial loss, poverty, lack mindset, isolation, worry",
    reversedMeaning: "Recovery from financial loss, spiritual poverty"
  },
  {
    name: "Six of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    uprightMeaning: "Giving, receiving, sharing wealth, generosity, charity",
    reversedMeaning: "Self-care, unpaid debts, one-sided charity"
  },
  {
    name: "Seven of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    uprightMeaning: "Long-term view, sustainable results, perseverance, investment",
    reversedMeaning: "Lack of long-term vision, limited success or reward"
  },
  {
    name: "Eight of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    uprightMeaning: "Apprenticeship, repetitive tasks, mastery, skill development",
    reversedMeaning: "Self-development, perfectionism, misdirected activity"
  },
  {
    name: "Nine of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    uprightMeaning: "Abundance, luxury, self-sufficiency, financial independence",
    reversedMeaning: "Self-worth, over-investment in work, hustling"
  },
  {
    name: "Ten of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    uprightMeaning: "Wealth, financial security, family, long-term success, contribution",
    reversedMeaning: "The dark side of wealth, financial failure or loss"
  },
  {
    name: "Page of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    uprightMeaning: "Manifestation, financial opportunity, skill development",
    reversedMeaning: "Lack of progress, procrastination, learn from failure"
  },
  {
    name: "Knight of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    uprightMeaning: "Hard work, productivity, routine, conservatism, perfectionism",
    reversedMeaning: "Self-discipline, boredom, feeling 'stuck', perfectionism"
  },
  {
    name: "Queen of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    uprightMeaning: "Nurturing, practical, providing financially, a working parent",
    reversedMeaning: "Financial independence, self-care, work-home conflict"
  },
  {
    name: "King of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    uprightMeaning: "Wealth, business, leadership, security, discipline, abundance",
    reversedMeaning: "Financially inept, obsessed with wealth and status, stubborn"
  }
];
