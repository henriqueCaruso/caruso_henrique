# Architecture Documentation

## Overview
**Career Evidence** is built as a client-side Single Page Application (SPA) using React 19, TypeScript, Vite, and Tailwind CSS.

## System Diagram

```
+-------------------------------------------------------------------+
|                           Browser SPA                             |
|                                                                   |
|   +-----------------------+     +-----------------------------+   |
|   |  Public Portfolio     |     |       Local Studio          |   |
|   |  (/, /about, /projects|     |         (/studio)           |   |
|   |  /experience, etc.)   |     |                             |   |
|   +-----------+-----------+     +--------------+--------------+   |
|               |                                |                  |
|               v                                v                  |
|   +-----------------------+     +-----------------------------+   |
|   |  src/content/profile  |     |  Browser LocalStorage       |   |
|   |     (profile.json)    |     |  (career_evidence_profile)  |   |
|   +-----------------------+     +-----------------------------+   |
|                                                                   |
+-------------------------------------------------------------------+
```

## Core Modules
- `src/content/profile.json`: Default structured profile JSON.
- `src/lib/languageContext.tsx`: React Context managing EN/PT state and fallback helpers.
- `src/lib/profileStorage.ts`: LocalStorage management, JSON validation, and export tools.
- `src/lib/aiPackageGenerator.ts`: Offline Markdown review package compiler.
- `src/pages/ResumePage.tsx`: Single-column printable ATS resume.
