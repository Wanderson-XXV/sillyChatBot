# NPC Forge

Gerador de NPCs com clima de fantasia para mesas de RPG, usando React + Vite no frontend, Express no backend, Prisma com SQLite para persistencia e LM Studio para geracao local.

## Rodando

1. Instale dependencias com `npm install`
2. Ajuste o arquivo `.env`
3. Rode `npm run prisma:generate`
4. Rode `npm run dev`

O servidor cria automaticamente o arquivo `dev.db` se ele ainda nao existir.

## Variaveis de ambiente

Use um `.env` com:

```env
DATABASE_URL="file:./dev.db"
LM_STUDIO_BASE_URL="http://26.5.249.89:1234"
LM_STUDIO_MODEL="qwen/qwen3.5-9b"
PORT=3001
```
