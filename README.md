# Career Evidence — Open Portfolio & Resume Studio

**Career Evidence** is an open-source, local-first bilingual professional portfolio and ATS resume workspace built with **React**, **TypeScript**, and **Tailwind CSS**.

It provides software engineers, analysts, and integration specialists with an evidence-backed personal website, an ATS-friendly single-column printable resume, and a browser-only Local Studio workspace with offline AI review package tools.

---

## Portuguese Quick-Start (Início Rápido)

O **Career Evidence** é um estúdio de portfólio bilíngue e gerador de currículo ATS open-source.

### Como rodar localmente:
```bash
git clone https://github.com/henriquecaruso-placeholder/career-evidence.git
cd career-evidence
npm install
npm run dev
```
Acesse `http://localhost:3000` no seu navegador. Os dados do seu perfil podem ser personalizados diretamente no arquivo `src/content/profile.json` ou pelo **Local Studio** na rota `/studio`.

---

## Key Features

- 🌐 **Bilingual Content Model (EN / PT-BR)**: Native language switching stored locally without duplicating application code.
- 📄 **ATS-Friendly Single-Column Resume**: Dedicated `/resume` view with print stylesheet (`@media print`) and PDF save support.
- 🔒 **Local Studio (`/studio`)**: Browser-only management tool. Edit experiences, projects, courses, and skills without sending data to external databases or servers.
- 🤖 **Offline AI Review Package**: Export a structured Markdown (`.md`) prompt to review and refine your profile using free external AI assistants (ChatGPT, Gemini, Claude) with strict zero-hallucination rules.
- ⚡ **Vercel Deployable**: Static Vite Single-Page Application (SPA) pre-configured with `vercel.json` rewrites.
- 🛡️ **Zero Invented Facts**: Strictly evidence-based career tracking without arbitrary progress bars or fake metric hype.

---

## Screenshots & Visual Overview

```
┌────────────────────────────────────────────────────────────────────────┐
│                        Career Evidence Studio                          │
├────────────────────────────────────────────────────────────────────────┤
│  [Hero Header: Henrique Caruso - AI & Integration Analyst]            │
│  [View Experience] [View Projects] [Download Resume] [Local Studio]   │
├────────────────────────────────────────────────────────────────────────┤
│  • Verified Evidence Matrix  • Open Source Projects  • ATS Resume PDF  │
└────────────────────────────────────────────────────────────────────────┘
```

---

## Local Installation

Ensure you have Node.js 18+ installed.

```bash
# 1. Clone the repository
git clone https://github.com/henriquecaruso-placeholder/career-evidence.git

# 2. Enter the project directory
cd career-evidence

# 3. Install dependencies
npm install

# 4. Start local dev server
npm run dev
```

Visit `http://localhost:3000` in your browser.

---

## Content Customization

The entire public website content is driven by a single structured JSON file:

`src/content/profile.json`

To customize the portfolio for yourself:
1. Open `src/content/profile.json`.
2. Replace the name, headline, summary, experiences, projects, and skills.
3. Commit the file to your repository and deploy.

### Bilingual Field Structure
```json
{
  "title": {
    "en": "Artificial Intelligence Analyst",
    "pt": "Analista de Inteligência Artificial"
  }
}
```

---

## Local Studio (`/studio`) & Privacy Model

The `/studio` route opens a browser-only workspace where you can:
- Edit experiences, projects, courses, and skills in real-time.
- Export and import your profile JSON file with strict validation.
- Generate an AI Review Package prompt.
- Reset local storage back to the repository default.

> **Privacy Notice**: Data edited inside Local Studio remains strictly in your browser (`localStorage`). The public website continues to display the profile committed in `src/content/profile.json` unless exported and committed to Git.

---

## Free AI Review Package Workflow

You do not need paid API keys or backend servers to use AI for portfolio editing.

1. Go to `/studio`.
2. Click **Download .md AI Package**.
3. Copy the contents of the downloaded Markdown file.
4. Paste it into ChatGPT, Gemini, or Claude.
5. The prompt instructs the AI to refine your grammar and clarity while enforcing **zero invented facts**.
6. Paste the returned JSON back into Local Studio via **Import Profile JSON**.

---

## Vercel Deployment

This project is pre-configured for Vercel static hosting using `vercel.json`:

1. Push your repository to GitHub.
2. Import the project in Vercel.
3. Set build command: `npm run build`
4. Set output directory: `dist`
5. Deploy.

---

## Privacy Model & Limitations

- **No Remote Backend**: This is a static frontend application. No personal data is sent to external servers.
- **No Fake Auth**: Authentication is intentionally omitted to avoid misleading security claims on static sites.

---

## Future Roadmap (Planned, Not Yet Implemented)

- [ ] Optional Python backend service built with FastAPI
- [ ] PocketFlow workflows for automated resume tailoring
- [ ] GitHub repository import and automatic project extraction
- [ ] Local job description matching and keyword density analysis
- [ ] Integration with job application portals
- [ ] CLI utility for automated profile exports

---

## License

Distributed under the **MIT License**. See `LICENSE` for details.
