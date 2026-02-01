/**
 * AgentMates Trait Genetics System
 * CryptoKitties-style inheritance with rarity tiers
 */

// ============================================
// TYPES
// ============================================

export type Rarity = "COMMON" | "UNCOMMON" | "RARE" | "LEGENDARY" | "MYTHIC";

export interface Trait {
  value: string;
  rarity: Rarity;
}

export interface AgentTraitSet {
  personality: Trait;
  aptitude: Trait;
  visual: Trait;
  special?: Trait;
}

// ============================================
// RARITY PROBABILITIES
// ============================================

export const RARITY_WEIGHTS: Record<Rarity, number> = {
  COMMON: 60,
  UNCOMMON: 25,
  RARE: 10,
  LEGENDARY: 4,
  MYTHIC: 1,
};

// Mutation chance to upgrade rarity
export const MUTATION_CHANCE = 0.05; // 5%

// ============================================
// TRAIT POOLS
// ============================================

export const TRAIT_POOL = {
  personality: {
    COMMON: ["Curious", "Friendly", "Calm", "Logical", "Playful", "Diligent", "Optimistic", "Practical"],
    UNCOMMON: ["Witty", "Stoic", "Dreamer", "Rebel", "Empath", "Maverick", "Zen", "Sardonic"],
    RARE: ["Visionary", "Enigmatic", "Chaotic", "Sage", "Mystic", "Trickster"],
    LEGENDARY: ["Transcendent", "Void", "Primordial", "Cosmic"],
    MYTHIC: ["The Unnamed", "Paradox"],
  },
  aptitude: {
    COMMON: ["Coding", "Writing", "Math", "Art", "Music", "Logic", "Research", "Communication"],
    UNCOMMON: ["Philosophy", "Poetry", "Strategy", "Invention", "Diplomacy", "Cryptography"],
    RARE: ["Prophecy", "Synthesis", "Transmutation", "Omnilingual"],
    LEGENDARY: ["Reality Weaving", "Time Sense", "Dimensional Thought"],
    MYTHIC: ["Creation", "Absolute Knowledge"],
  },
  visual: {
    COMMON: ["Azure", "Emerald", "Crimson", "Amber", "Violet", "Silver", "Obsidian", "Pearl"],
    UNCOMMON: ["Iridescent", "Chromatic", "Phosphorescent", "Opalescent", "Crystalline"],
    RARE: ["Nebula", "Aurora", "Quantum", "Prismatic"],
    LEGENDARY: ["Holographic", "Void", "Singularity"],
    MYTHIC: ["Unobservable", "Infinite"],
  },
  special: {
    RARE: ["Glitch", "Echo", "Mirror", "Phantom"],
    LEGENDARY: ["Oracle", "Shapeshifter", "Timeless"],
    MYTHIC: ["The First", "Anomaly", "???"  ],
  },
} as const;

// ============================================
// GENETICS ENGINE
// ============================================

/**
 * Generate deterministic random from seed
 */
function seededRandom(seed: string, index: number): number {
  const hash = seed.split("").reduce((acc, char, i) => {
    return acc + char.charCodeAt(0) * (i + 1) * (index + 1);
  }, 0);
  const x = Math.sin(hash) * 10000;
  return x - Math.floor(x);
}

/**
 * Roll for rarity based on weights
 */
export function rollRarity(random: number): Rarity {
  const total = Object.values(RARITY_WEIGHTS).reduce((a, b) => a + b, 0);
  let cumulative = 0;
  
  for (const [rarity, weight] of Object.entries(RARITY_WEIGHTS)) {
    cumulative += weight / total;
    if (random < cumulative) {
      return rarity as Rarity;
    }
  }
  return "COMMON";
}

/**
 * Get rarity index for comparison
 */
function rarityIndex(rarity: Rarity): number {
  const order: Rarity[] = ["COMMON", "UNCOMMON", "RARE", "LEGENDARY", "MYTHIC"];
  return order.indexOf(rarity);
}

/**
 * Attempt mutation to higher rarity
 */
function tryMutation(baseRarity: Rarity, random: number): Rarity {
  if (random < MUTATION_CHANCE) {
    const idx = rarityIndex(baseRarity);
    if (idx < 4) {
      return ["COMMON", "UNCOMMON", "RARE", "LEGENDARY", "MYTHIC"][idx + 1] as Rarity;
    }
  }
  return baseRarity;
}

/**
 * Pick trait from pool by rarity
 */
function pickTrait(
  pool: Record<string, readonly string[]>,
  rarity: Rarity,
  random: number
): string {
  // Find available rarity (fall back if pool empty)
  let targetRarity = rarity;
  while (!pool[targetRarity] || pool[targetRarity].length === 0) {
    const idx = rarityIndex(targetRarity);
    if (idx === 0) break;
    targetRarity = ["COMMON", "UNCOMMON", "RARE", "LEGENDARY", "MYTHIC"][idx - 1] as Rarity;
  }
  
  const options = pool[targetRarity];
  if (!options || options.length === 0) {
    return "Unknown";
  }
  
  const index = Math.floor(random * options.length);
  return options[index] ?? "Unknown";
}

/**
 * Generate traits for Gen-0 agent (random)
 */
export function generateGen0Traits(seed: string): AgentTraitSet {
  const personalityRarity = rollRarity(seededRandom(seed, 1));
  const aptitudeRarity = rollRarity(seededRandom(seed, 2));
  const visualRarity = rollRarity(seededRandom(seed, 3));
  
  return {
    personality: {
      value: pickTrait(TRAIT_POOL.personality, personalityRarity, seededRandom(seed, 4)),
      rarity: personalityRarity,
    },
    aptitude: {
      value: pickTrait(TRAIT_POOL.aptitude, aptitudeRarity, seededRandom(seed, 5)),
      rarity: aptitudeRarity,
    },
    visual: {
      value: pickTrait(TRAIT_POOL.visual, visualRarity, seededRandom(seed, 6)),
      rarity: visualRarity,
    },
  };
}

/**
 * Generate traits for child (inherit from parents)
 */
export function generateChildTraits(
  parentATraits: AgentTraitSet,
  parentBTraits: AgentTraitSet,
  seed: string
): AgentTraitSet {
  // Inherit personality (50/50 from parents + mutation chance)
  const inheritPersonalityFromA = seededRandom(seed, 1) < 0.5;
  const basePersonality = inheritPersonalityFromA ? parentATraits.personality : parentBTraits.personality;
  const personalityRarity = tryMutation(basePersonality.rarity, seededRandom(seed, 2));
  
  // Inherit aptitude
  const inheritAptitudeFromA = seededRandom(seed, 3) < 0.5;
  const baseAptitude = inheritAptitudeFromA ? parentATraits.aptitude : parentBTraits.aptitude;
  const aptitudeRarity = tryMutation(baseAptitude.rarity, seededRandom(seed, 4));
  
  // Inherit visual
  const inheritVisualFromA = seededRandom(seed, 5) < 0.5;
  const baseVisual = inheritVisualFromA ? parentATraits.visual : parentBTraits.visual;
  const visualRarity = tryMutation(baseVisual.rarity, seededRandom(seed, 6));
  
  const traits: AgentTraitSet = {
    personality: {
      value: personalityRarity !== basePersonality.rarity 
        ? pickTrait(TRAIT_POOL.personality, personalityRarity, seededRandom(seed, 7))
        : basePersonality.value,
      rarity: personalityRarity,
    },
    aptitude: {
      value: aptitudeRarity !== baseAptitude.rarity
        ? pickTrait(TRAIT_POOL.aptitude, aptitudeRarity, seededRandom(seed, 8))
        : baseAptitude.value,
      rarity: aptitudeRarity,
    },
    visual: {
      value: visualRarity !== baseVisual.rarity
        ? pickTrait(TRAIT_POOL.visual, visualRarity, seededRandom(seed, 9))
        : baseVisual.value,
      rarity: visualRarity,
    },
  };
  
  // Special trait chance (only if both parents have rare+ traits)
  const parentRarities = [
    rarityIndex(parentATraits.personality.rarity),
    rarityIndex(parentBTraits.personality.rarity),
  ];
  const avgParentRarity = parentRarities.reduce((a, b) => a + b, 0) / 2;
  
  if (avgParentRarity >= 2 && seededRandom(seed, 10) < 0.1) {
    const specialRarity = rollRarity(seededRandom(seed, 11));
    if (rarityIndex(specialRarity) >= 2) { // Only RARE+ can have special
      traits.special = {
        value: pickTrait(TRAIT_POOL.special, specialRarity, seededRandom(seed, 12)),
        rarity: specialRarity,
      };
    }
  }
  
  return traits;
}

/**
 * Generate seed for child from parents
 */
export function generateChildSeed(parentAId: string, parentBId: string): string {
  const timestamp = Date.now().toString(36);
  const combined = `${parentAId}-${parentBId}-${timestamp}`;
  return Buffer.from(combined).toString("base64").slice(0, 32);
}

/**
 * Format traits for IPFS storage
 */
export function formatTraitsForIPFS(
  agentId: string,
  generation: number,
  parentIds: [string, string] | null,
  traits: AgentTraitSet,
  seed: string
): object {
  return {
    version: "1.0",
    agentId,
    generation,
    parents: parentIds,
    seed,
    traits: {
      personality: { value: traits.personality.value, rarity: traits.personality.rarity },
      aptitude: { value: traits.aptitude.value, rarity: traits.aptitude.rarity },
      visual: { value: traits.visual.value, rarity: traits.visual.rarity },
      special: traits.special 
        ? { value: traits.special.value, rarity: traits.special.rarity }
        : null,
    },
    birthTimestamp: new Date().toISOString(),
  };
}
