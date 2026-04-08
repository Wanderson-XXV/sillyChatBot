function splitLines(value) {
  return value ? value.split("\n").filter(Boolean) : [];
}

function joinLines(value) {
  return value
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);
}

export function createDraftFromGeneratedNpc(npc, meta = {}) {
  return {
    id: "",
    name: npc.name || "",
    title: npc.title || "",
    race: npc.race || "",
    ancestryNotes: npc.ancestryNotes || "",
    profession: npc.profession || "",
    storyRole: npc.storyRole || "",
    vibe: npc.vibe || "",
    summary: npc.summary || "",
    alignmentOrder: npc.alignment?.order || "neutral",
    alignmentMoral: npc.alignment?.moral || "neutral",
    settingSummary: meta.settingSummary || "",
    promptNotes: meta.promptNotes || "",
    backstory: npc.backstory || "",
    appearance: npc.appearance || "",
    clothing: npc.clothing || "",
    personality: npc.personality || "",
    bondsText: (npc.bonds || []).join("\n"),
    flawsText: (npc.flaws || []).join("\n"),
    interestsText: (npc.interests || []).join("\n"),
    conflictsText: (npc.conflicts || []).join("\n"),
    locationsText: (npc.locations || []).join("\n"),
    secretsText: (npc.secrets || []).join("\n"),
    mannerismsText: (npc.mannerisms || []).join("\n"),
    relationshipHooksText: (npc.relationshipHooks || []).join("\n"),
    age: npc.identity?.age || "",
    genderExpression: npc.identity?.genderExpression || "",
    pronouns: npc.identity?.pronouns || "",
    strength: npc.status?.strength ?? 10,
    dexterity: npc.status?.dexterity ?? 10,
    constitution: npc.status?.constitution ?? 10,
    intelligence: npc.status?.intelligence ?? 10,
    wisdom: npc.status?.wisdom ?? 10,
    charisma: npc.status?.charisma ?? 10,
    hitPoints: npc.status?.hitPoints ?? 10,
    gold: npc.wealth?.gold ?? 0,
    silver: npc.wealth?.silver ?? 0,
    copper: npc.wealth?.copper ?? 0,
  };
}

export function createDraftFromStoredNpc(npc) {
  let raw = null;

  try {
    raw = npc.rawJson ? JSON.parse(npc.rawJson) : null;
  } catch {
    raw = null;
  }

  return {
    id: npc.id,
    name: npc.name || "",
    title: npc.title || "",
    race: npc.race || "",
    ancestryNotes: raw?.ancestryNotes || npc.ancestryNotes || "",
    profession: npc.profession || "",
    storyRole: npc.storyRole || "",
    vibe: raw?.vibe || npc.vibe || "",
    summary: raw?.summary || npc.summary || npc.personality || "",
    alignmentOrder: npc.alignmentOrder || raw?.alignment?.order || "neutral",
    alignmentMoral: npc.alignmentMoral || raw?.alignment?.moral || "neutral",
    settingSummary: npc.settingSummary || "",
    promptNotes: npc.promptNotes || "",
    backstory: raw?.backstory || npc.backstory || "",
    appearance: raw?.appearance || npc.appearance || "",
    clothing: raw?.clothing || npc.clothing || "",
    personality: raw?.personality || npc.personality || "",
    bondsText: (raw?.bonds || splitLines(npc.bonds)).join("\n"),
    flawsText: (raw?.flaws || splitLines(npc.flaws)).join("\n"),
    interestsText: (raw?.interests || splitLines(npc.interests)).join("\n"),
    conflictsText: (raw?.conflicts || splitLines(npc.conflicts)).join("\n"),
    locationsText: (raw?.locations || splitLines(npc.locations)).join("\n"),
    secretsText: (raw?.secrets || splitLines(npc.secrets)).join("\n"),
    mannerismsText: (raw?.mannerisms || splitLines(npc.mannerisms)).join("\n"),
    relationshipHooksText: (raw?.relationshipHooks || []).join("\n"),
    age: npc.age || raw?.identity?.age || "",
    genderExpression: npc.genderExpression || raw?.identity?.genderExpression || "",
    pronouns: npc.pronouns || raw?.identity?.pronouns || "",
    strength: raw?.status?.strength ?? 10,
    dexterity: raw?.status?.dexterity ?? 10,
    constitution: raw?.status?.constitution ?? 10,
    intelligence: raw?.status?.intelligence ?? 10,
    wisdom: raw?.status?.wisdom ?? 10,
    charisma: raw?.status?.charisma ?? 10,
    hitPoints: raw?.status?.hitPoints ?? 10,
    gold: npc.gold ?? raw?.wealth?.gold ?? 0,
    silver: npc.silver ?? raw?.wealth?.silver ?? 0,
    copper: npc.copper ?? raw?.wealth?.copper ?? 0,
  };
}

export function serializeDraftForSave(draft) {
  const npcJson = {
    name: draft.name,
    title: draft.title,
    race: draft.race,
    ancestryNotes: draft.ancestryNotes,
    profession: draft.profession,
    storyRole: draft.storyRole,
    vibe: draft.vibe,
    summary: draft.summary,
    alignment: {
      order: draft.alignmentOrder,
      moral: draft.alignmentMoral,
    },
    identity: {
      age: draft.age,
      genderExpression: draft.genderExpression,
      pronouns: draft.pronouns,
    },
    appearance: draft.appearance,
    clothing: draft.clothing,
    personality: draft.personality,
    backstory: draft.backstory,
    status: {
      strength: Number(draft.strength) || 10,
      dexterity: Number(draft.dexterity) || 10,
      constitution: Number(draft.constitution) || 10,
      intelligence: Number(draft.intelligence) || 10,
      wisdom: Number(draft.wisdom) || 10,
      charisma: Number(draft.charisma) || 10,
      hitPoints: Number(draft.hitPoints) || 10,
    },
    bonds: joinLines(draft.bondsText),
    flaws: joinLines(draft.flawsText),
    interests: joinLines(draft.interestsText),
    conflicts: joinLines(draft.conflictsText),
    locations: joinLines(draft.locationsText),
    secrets: joinLines(draft.secretsText),
    mannerisms: joinLines(draft.mannerismsText),
    relationshipHooks: joinLines(draft.relationshipHooksText),
    wealth: {
      gold: Number(draft.gold) || 0,
      silver: Number(draft.silver) || 0,
      copper: Number(draft.copper) || 0,
    },
  };

  return {
    name: draft.name,
    title: draft.title,
    race: draft.race,
    ancestryNotes: draft.ancestryNotes,
    profession: draft.profession,
    storyRole: draft.storyRole,
    vibe: draft.vibe,
    summary: draft.summary,
    alignmentOrder: draft.alignmentOrder,
    alignmentMoral: draft.alignmentMoral,
    settingSummary: draft.settingSummary,
    promptNotes: draft.promptNotes,
    backstory: draft.backstory,
    appearance: draft.appearance,
    clothing: draft.clothing,
    personality: draft.personality,
    bonds: npcJson.bonds.join("\n"),
    flaws: npcJson.flaws.join("\n"),
    interests: npcJson.interests.join("\n"),
    conflicts: npcJson.conflicts.join("\n"),
    locations: npcJson.locations.join("\n"),
    secrets: npcJson.secrets.join("\n"),
    mannerisms: npcJson.mannerisms.join("\n"),
    age: draft.age,
    genderExpression: draft.genderExpression,
    pronouns: draft.pronouns,
    gold: npcJson.wealth.gold,
    silver: npcJson.wealth.silver,
    copper: npcJson.wealth.copper,
    rawJson: JSON.stringify(npcJson, null, 2),
  };
}
