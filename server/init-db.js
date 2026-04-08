import fs from "node:fs";
import path from "node:path";
import initSqlJs from "sql.js";

const databasePath = path.resolve(process.cwd(), "prisma", "dev.db");

function ensureColumn(db, tableName, columnName, definition) {
  const result = db.exec(`PRAGMA table_info("${tableName}")`);
  const columns = (result[0]?.values || []).map((row) => row[1]);

  if (!columns.includes(columnName)) {
    db.exec(`ALTER TABLE "${tableName}" ADD COLUMN "${columnName}" ${definition}`);
  }
}

export async function initializeDatabase() {
  fs.mkdirSync(path.dirname(databasePath), { recursive: true });

  const SQL = await initSqlJs();
  const existingBuffer = fs.existsSync(databasePath)
    ? fs.readFileSync(databasePath)
    : undefined;
  const db = new SQL.Database(existingBuffer);

  db.exec(`
    CREATE TABLE IF NOT EXISTS "Npc" (
      "id" TEXT NOT NULL PRIMARY KEY,
      "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
      "updatedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
      "name" TEXT NOT NULL,
      "title" TEXT,
      "race" TEXT NOT NULL,
      "ancestryNotes" TEXT,
      "profession" TEXT NOT NULL,
      "storyRole" TEXT NOT NULL,
      "vibe" TEXT NOT NULL,
      "summary" TEXT,
      "alignmentOrder" TEXT NOT NULL,
      "alignmentMoral" TEXT NOT NULL,
      "settingSummary" TEXT NOT NULL,
      "promptNotes" TEXT,
      "backstory" TEXT NOT NULL,
      "appearance" TEXT NOT NULL,
      "clothing" TEXT NOT NULL,
      "personality" TEXT NOT NULL,
      "bonds" TEXT NOT NULL,
      "flaws" TEXT NOT NULL,
      "interests" TEXT NOT NULL,
      "conflicts" TEXT NOT NULL,
      "locations" TEXT NOT NULL,
      "secrets" TEXT,
      "mannerisms" TEXT,
      "age" TEXT,
      "genderExpression" TEXT,
      "pronouns" TEXT,
      "strength" INTEGER NOT NULL DEFAULT 10,
      "dexterity" INTEGER NOT NULL DEFAULT 10,
      "constitution" INTEGER NOT NULL DEFAULT 10,
      "intelligence" INTEGER NOT NULL DEFAULT 10,
      "wisdom" INTEGER NOT NULL DEFAULT 10,
      "charisma" INTEGER NOT NULL DEFAULT 10,
      "hitPoints" INTEGER NOT NULL DEFAULT 10,
      "gold" INTEGER NOT NULL DEFAULT 0,
      "silver" INTEGER NOT NULL DEFAULT 0,
      "copper" INTEGER NOT NULL DEFAULT 0,
      "rawJson" TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS "NpcRelation" (
      "id" TEXT NOT NULL PRIMARY KEY,
      "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
      "type" TEXT NOT NULL,
      "description" TEXT,
      "sourceNpcId" TEXT NOT NULL,
      "targetNpcId" TEXT NOT NULL,
      CONSTRAINT "NpcRelation_sourceNpcId_fkey"
        FOREIGN KEY ("sourceNpcId") REFERENCES "Npc" ("id")
        ON DELETE CASCADE ON UPDATE CASCADE,
      CONSTRAINT "NpcRelation_targetNpcId_fkey"
        FOREIGN KEY ("targetNpcId") REFERENCES "Npc" ("id")
        ON DELETE CASCADE ON UPDATE CASCADE
    );

    CREATE TABLE IF NOT EXISTS "Upload" (
      "id" TEXT NOT NULL PRIMARY KEY,
      "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
      "originalName" TEXT NOT NULL,
      "mimeType" TEXT NOT NULL,
      "fileName" TEXT NOT NULL,
      "filePath" TEXT NOT NULL,
      "size" INTEGER NOT NULL,
      "npcId" TEXT,
      CONSTRAINT "Upload_npcId_fkey"
        FOREIGN KEY ("npcId") REFERENCES "Npc" ("id")
        ON DELETE SET NULL ON UPDATE CASCADE
    );

    CREATE INDEX IF NOT EXISTS "NpcRelation_sourceNpcId_idx" ON "NpcRelation"("sourceNpcId");
    CREATE INDEX IF NOT EXISTS "NpcRelation_targetNpcId_idx" ON "NpcRelation"("targetNpcId");
  `);

  ensureColumn(db, "Npc", "summary", "TEXT");
  ensureColumn(db, "Npc", "strength", "INTEGER NOT NULL DEFAULT 10");
  ensureColumn(db, "Npc", "dexterity", "INTEGER NOT NULL DEFAULT 10");
  ensureColumn(db, "Npc", "constitution", "INTEGER NOT NULL DEFAULT 10");
  ensureColumn(db, "Npc", "intelligence", "INTEGER NOT NULL DEFAULT 10");
  ensureColumn(db, "Npc", "wisdom", "INTEGER NOT NULL DEFAULT 10");
  ensureColumn(db, "Npc", "charisma", "INTEGER NOT NULL DEFAULT 10");
  ensureColumn(db, "Npc", "hitPoints", "INTEGER NOT NULL DEFAULT 10");

  const data = db.export();
  fs.writeFileSync(databasePath, Buffer.from(data));
  db.close();

  return databasePath;
}

if (process.argv[1]?.endsWith("init-db.js")) {
  const readyPath = await initializeDatabase();
  console.log(`Banco SQLite inicializado em ${readyPath}`);
}
