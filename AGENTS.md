# AGENTS.md — Coding Agent Guidance

This document provides instructions for AI coding agents (Antigravity, Claude Code, Codex, GitHub Copilot, etc.) working on the **Career Evidence** repository.

## Project Purpose
**Career Evidence** is an open-source, local-first bilingual portfolio and ATS resume studio. It is built as a static Single Page Application (SPA) deployable to Vercel.

---

## Architectural Principles
1. **Zero Server Backend**: The current MVP is a pure client-side static React application. Do NOT introduce Express backends, databases, Firebase, Supabase, or external paid APIs unless explicitly requested.
2. **Single Source of Truth**: Public profile data is stored in `src/content/profile.json`.
3. **Local Studio Storage**: User edits in `/studio` are stored in browser `localStorage` (`career_evidence_profile_v1`).
4. **Bilingual Requirement**: All user-facing text strings must support English (`en`) and Brazilian Portuguese (`pt`). Default language is English.

---

## Important File Locations
- `src/content/profile.json`: Core structured profile data for Henrique Caruso.
- `src/types/profile.ts`: TypeScript interfaces for profile, experiences, projects, skills, evidence.
- `src/lib/languageContext.tsx`: React Context for EN / PT-BR language toggling.
- `src/lib/profileStorage.ts`: Local storage persistence, import/export, and schema validation.
- `src/lib/aiPackageGenerator.ts`: Markdown AI Review Package generator.
- `src/pages/ResumePage.tsx`: ATS-friendly single-column printable resume view.
- `src/pages/StudioPage.tsx`: Local Studio management workspace.
- `vercel.json`: SPA rewrite configuration for Vercel.

---

## Required Commands
```bash
# Install dependencies
npm install

# Start development server on port 3000
npm run dev

# Run TypeScript build verification
npm run build

# Run TypeScript linter
npm run lint
```

---

## Strict Professional Facts Guardrail
> **CRITICAL RULE**: Do NOT invent or hallucinate professional facts, metrics, company names, dates, clients, or technologies for Henrique Caruso or any other profile.
> Only use facts provided in `src/content/profile.json` or explicitly supplied by the user.

---

## Coding Conventions
- Use strict TypeScript without `any`.
- Use functional components with hooks.
- Keep components small, modular, and focused (< 250 lines per file).
- Use Tailwind CSS classes for styling.
- All icons must be imported from `lucide-react`.
- Update repository documentation (`README.md`, `AGENTS.md`, `docs/*`) whenever system behavior changes.
