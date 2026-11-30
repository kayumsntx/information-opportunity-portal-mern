# Information & Opportunity Portal — MERN

Monorepo for a multilingual information and opportunity portal.

## Apps
- `apps/api` — Express + Node.js + TypeScript backend
- `apps/web` — React + Vite + TypeScript frontend

## Packages
- `packages/shared` — shared types & constants
- `packages/validation` — shared Zod schemas (populated from Phase 3)

## Phase
Currently on **Phase 1 — Project Foundation**.

## Commands
```bash
pnpm install       # install all workspace deps
pnpm dev           # run API (:5000) + Web (:5173) together
pnpm dev:api       # API only
pnpm dev:web       # Web only
pnpm typecheck     # typecheck every workspace package
pnpm build         # build every workspace package