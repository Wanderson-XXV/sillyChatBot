import { jsonrepair } from "jsonrepair";
import { env } from "./env.js";
import {
  extractJsonObject,
  npcGenerationInputSchema,
  npcModelSchema,
} from "./npc-schema.js";
import { buildNpcUserPrompt, npcPromptBlueprint } from "./prompts.js";

function collectOutputText(payload) {
  if (!payload?.output || !Array.isArray(payload.output)) {
    return "";
  }

  return payload.output
    .filter((item) => item.type === "message" || item.type === "reasoning")
    .map((item) => item.content || "")
    .join("\n");
}

export async function generateNpc(input) {
  const parsedInput = npcGenerationInputSchema.parse(input);

  const response = await fetch(`${env.lmStudioBaseUrl}/api/v1/chat`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: env.lmStudioModel,
      system_prompt: npcPromptBlueprint,
      input: buildNpcUserPrompt(parsedInput),
      temperature: 0.75,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`LM Studio retornou ${response.status}: ${errorText}`);
  }

  const payload = await response.json();
  const text = collectOutputText(payload);
  const json = extractJsonObject(text);
  const repairedJson = jsonrepair(json);
  const npc = npcModelSchema.parse(JSON.parse(repairedJson));

  return npc;
}
