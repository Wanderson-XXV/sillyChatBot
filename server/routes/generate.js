import { Router } from "express";
import { generateNpc } from "../lib/lmstudio.js";
import {
  normalizeNpcForStorage,
  npcGenerationInputSchema,
} from "../lib/npc-schema.js";
import { objectHasReplacementCharacter, repairObjectStrings } from "../lib/text-repair.js";

const router = Router();

router.post("/", async (req, res) => {
  try {
    const input = npcGenerationInputSchema.parse(req.body || {});
    const npc = repairObjectStrings(await generateNpc(input));
    const normalized = normalizeNpcForStorage(input, npc);

    res.json({
      input,
      npc,
      normalized,
      warnings: objectHasReplacementCharacter(npc)
        ? [
            "A resposta do modelo contem caracteres ja perdidos (�). Considere gerar novamente este NPC.",
          ]
        : [],
    });
  } catch (error) {
    res.status(400).json({
      error: error.message || "Falha ao gerar NPC.",
    });
  }
});

export default router;
