import { z } from "zod";

export const npcGenerationInputSchema = z.object({
  settingSummary: z.string().trim().default(""),
  profession: z.string().trim().default(""),
  storyRole: z.string().trim().default(""),
  vibe: z.string().trim().default(""),
  alignmentOrder: z.enum(["lawful", "neutral", "chaotic"]).default("neutral"),
  alignmentMoral: z.enum(["good", "neutral", "evil"]).default("neutral"),
  promptNotes: z.string().trim().default(""),
});

export const npcModelSchema = z.object({
  name: z.string(),
  title: z.string().default(""),
  race: z.string(),
  ancestryNotes: z.string().default(""),
  profession: z.string(),
  storyRole: z.string(),
  vibe: z.string(),
  summary: z.string(),
  alignment: z.object({
    order: z.enum(["lawful", "neutral", "chaotic"]),
    moral: z.enum(["good", "neutral", "evil"]),
  }),
  identity: z.object({
    age: z.string().default(""),
    genderExpression: z.string().default(""),
    pronouns: z.string().default(""),
  }),
  appearance: z.string(),
  clothing: z.string(),
  personality: z.string(),
  backstory: z.string(),
  status: z.object({
    strength: z.number().int().min(1).max(30),
    dexterity: z.number().int().min(1).max(30),
    constitution: z.number().int().min(1).max(30),
    intelligence: z.number().int().min(1).max(30),
    wisdom: z.number().int().min(1).max(30),
    charisma: z.number().int().min(1).max(30),
    hitPoints: z.number().int().min(1).max(300),
  }),
  bonds: z.array(z.string()).min(1),
  flaws: z.array(z.string()).min(1),
  interests: z.array(z.string()).min(1),
  conflicts: z.array(z.string()).min(1),
  locations: z.array(z.string()).min(1),
  secrets: z.array(z.string()).min(1).default([]),
  mannerisms: z.array(z.string()).min(1).default([]),
  wealth: z.object({
    gold: z.number().int().nonnegative(),
    silver: z.number().int().nonnegative(),
    copper: z.number().int().nonnegative(),
  }),
  relationshipHooks: z.array(z.string()).min(1).default([]),
});

export function extractJsonObject(text) {
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");

  if (start === -1 || end === -1 || end <= start) {
    throw new Error("Nao foi possivel localizar JSON valido na resposta do modelo.");
  }

  return text.slice(start, end + 1);
}

export function normalizeNpcForStorage(input, npc) {
  return {
    name: npc.name,
    title: npc.title || "",
    race: npc.race,
    ancestryNotes: npc.ancestryNotes || "",
    profession: npc.profession || input.profession || "",
    storyRole: npc.storyRole || input.storyRole || "",
    vibe: npc.vibe || input.vibe || "",
    summary: npc.summary,
    alignmentOrder: npc.alignment.order,
    alignmentMoral: npc.alignment.moral,
    settingSummary: input.settingSummary,
    promptNotes: input.promptNotes,
    backstory: npc.backstory,
    appearance: npc.appearance,
    clothing: npc.clothing,
    personality: npc.personality,
    bonds: npc.bonds.join("\n"),
    flaws: npc.flaws.join("\n"),
    interests: npc.interests.join("\n"),
    conflicts: npc.conflicts.join("\n"),
    locations: npc.locations.join("\n"),
    secrets: npc.secrets.join("\n"),
    mannerisms: npc.mannerisms.join("\n"),
    age: npc.identity.age || "",
    genderExpression: npc.identity.genderExpression || "",
    pronouns: npc.identity.pronouns || "",
    strength: npc.status.strength,
    dexterity: npc.status.dexterity,
    constitution: npc.status.constitution,
    intelligence: npc.status.intelligence,
    wisdom: npc.status.wisdom,
    charisma: npc.status.charisma,
    hitPoints: npc.status.hitPoints,
    gold: npc.wealth.gold,
    silver: npc.wealth.silver,
    copper: npc.wealth.copper,
    rawJson: JSON.stringify(npc, null, 2),
  };
}
