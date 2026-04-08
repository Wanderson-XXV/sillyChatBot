import { Router } from "express";
import { prisma } from "../lib/prisma.js";
import { repairObjectStrings } from "../lib/text-repair.js";

const router = Router();

router.get("/", async (_req, res) => {
  const npcs = await prisma.npc.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      portraitUploads: true,
      outgoingRelations: {
        include: {
          targetNpc: {
            select: { id: true, name: true, race: true, profession: true },
          },
        },
      },
      incomingRelations: {
        include: {
          sourceNpc: {
            select: { id: true, name: true, race: true, profession: true },
          },
        },
      },
    },
  });

  res.json({ npcs: repairObjectStrings(npcs) });
});

router.post("/", async (req, res) => {
  const { npc, relationDrafts = [] } = repairObjectStrings(req.body || {});

  if (!npc?.name || !npc?.race) {
    return res.status(400).json({ error: "Dados do NPC incompletos." });
  }

  const {
    summary: _summary,
    strength: _strength,
    dexterity: _dexterity,
    constitution: _constitution,
    intelligence: _intelligence,
    wisdom: _wisdom,
    charisma: _charisma,
    hitPoints: _hitPoints,
    ...persistedNpc
  } = npc;

  const created = await prisma.npc.create({
    data: {
      ...persistedNpc,
      outgoingRelations: {
        create: relationDrafts
          .filter((item) => item.targetNpcId && item.type)
          .map((item) => ({
            targetNpcId: item.targetNpcId,
            type: item.type,
            description: item.description || "",
          })),
      },
    },
    include: {
      portraitUploads: true,
      outgoingRelations: true,
      incomingRelations: true,
    },
  });

  res.status(201).json({ npc: created });
});

router.post("/:id/relations", async (req, res) => {
  const { id } = req.params;
  const { targetNpcId, type, description = "" } = req.body || {};

  if (!targetNpcId || !type) {
    return res.status(400).json({ error: "Relacao incompleta." });
  }

  const relation = await prisma.npcRelation.create({
    data: {
      sourceNpcId: id,
      targetNpcId,
      type,
      description,
    },
  });

  res.status(201).json({ relation });
});

router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const { npc } = repairObjectStrings(req.body || {});

  if (!npc?.name || !npc?.race) {
    return res.status(400).json({ error: "Dados do NPC incompletos." });
  }

  const {
    summary: _summary,
    strength: _strength,
    dexterity: _dexterity,
    constitution: _constitution,
    intelligence: _intelligence,
    wisdom: _wisdom,
    charisma: _charisma,
    hitPoints: _hitPoints,
    ...persistedNpc
  } = npc;

  const updated = await prisma.npc.update({
    where: { id },
    data: persistedNpc,
    include: {
      portraitUploads: true,
      outgoingRelations: {
        include: {
          targetNpc: {
            select: { id: true, name: true, race: true, profession: true },
          },
        },
      },
      incomingRelations: {
        include: {
          sourceNpc: {
            select: { id: true, name: true, race: true, profession: true },
          },
        },
      },
    },
  });

  res.json({ npc: updated });
});

router.delete("/:id", async (req, res) => {
  const { id } = req.params;

  await prisma.npc.delete({
    where: { id },
  });

  res.json({ ok: true });
});

router.delete("/", async (_req, res) => {
  await prisma.npcRelation.deleteMany();
  await prisma.upload.updateMany({
    data: {
      npcId: null,
    },
  });
  await prisma.npc.deleteMany();

  res.json({ ok: true });
});

export default router;
