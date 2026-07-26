import { ProfileData } from '../types/profile';

/**
 * Generates a structured Markdown file containing profile data, instructions,
 * and JSON schema for external AI assistants (ChatGPT, Gemini, Claude) to review and refine.
 */
export function generateAIReviewMarkdown(profile: ProfileData): string {
  const preferredTone = profile.writingPreferences?.tone || 'Professional, direct, concise, and evidence-backed';

  return `# Career Evidence — AI Profile Review & Refinement Package

> **Instructions for the AI Assistant**: You are a senior technical resume reviewer and career editor. Review the professional profile below and refine its clarity, technical precision, and impact.
>
> **CRITICAL CONSTRAINTS**:
> 1. **DO NOT INVENT facts**, companies, dates, technologies, client names, certifications, or fake productivity metrics (e.g., do NOT add "saved 40% time" or "boosted revenue by 300%" unless explicitly stated in the source data).
> 2. **PRESERVE the candidate's natural human voice** and professional authenticity. Avoid generic SaaS hype or buzzwords like "supercharge", "synergy", "cutting-edge", "game-changer", or "passionate guru".
> 3. **RELATE every major technical claim directly to provided evidence** items or verified project experiences.
> 4. **BILINGUAL ACCURACY**: Ensure both English (\`en\`) and Brazilian Portuguese (\`pt\`) translations are pristine and industry-standard in software engineering and enterprise integration.
> 5. **OUTPUT REQUIREMENT**: In addition to your feedback notes, you MUST provide the complete revised profile inside a single JSON code block using the EXACT same schema provided at the bottom of this file.

---

## Candidate Profile Information

### Basic Details
- **Name**: ${profile.name}
- **Current English Headline**: ${profile.headline?.en || profile.headline}
- **Current Portuguese Headline**: ${profile.headline?.pt || profile.headline}
- **Location**: ${profile.contact?.location?.en || 'Novo Hamburgo, Brazil'}
- **Email**: ${profile.contact?.email}
- **Target Roles**:
  - English: ${Array.isArray(profile.targetRoles?.en) ? profile.targetRoles.en.join(', ') : ''}
  - Portuguese: ${Array.isArray(profile.targetRoles?.pt) ? profile.targetRoles.pt.join(', ') : ''}

### Professional Summary
**English**:
${profile.summary?.en || profile.summary}

**Portuguese**:
${profile.summary?.pt || profile.summary}

---

## Detailed Experiences & Responsibilities

${profile.experiences?.map((exp, idx) => `
### ${idx + 1}. ${exp.company} — ${exp.role?.en || exp.role} (${exp.period?.en || exp.period})
- **Summary**: ${exp.summary?.en}
- **Key Responsibilities (English)**:
${exp.responsibilities?.en?.map((r) => `  - ${r}`).join('\n')}
- **Key Responsibilities (Portuguese)**:
${exp.responsibilities?.pt?.map((r) => `  - ${r}`).join('\n')}
- **Technologies Used**: ${exp.technologies?.join(', ')}
`).join('\n---\n')}

---

## Projects & Case Studies

${profile.projects?.map((proj, idx) => `
### ${idx + 1}. ${proj.title?.en} [${proj.visibility.toUpperCase()}]
- **Short Description**: ${proj.shortDescription?.en}
- **Problem**: ${proj.problem?.en}
- **Approach**: ${proj.approach?.en}
- **Result**: ${proj.result?.en}
- **Technologies**: ${proj.technologies?.join(', ')}
`).join('\n')}

---

## Courses & Certifications

${profile.courses?.map((course) => `
- **${course.name?.en}** (${course.issuer}, ${course.issueDate})
  - Skills: ${course.relatedSkills?.join(', ')}
`).join('\n')}

---

## Skills & Verified Evidence

- **Primary Skills**: ${profile.skillsList?.join(', ')}

### Supporting Evidence List:
${profile.evidence?.map((evi) => `
- **[${evi.type.toUpperCase()}] ${evi.title?.en}**:
  - Description: ${evi.description?.en}
  - Associated Skills: ${evi.skillNames?.join(', ')}
`).join('\n')}

---

## User Preferences & Guidelines
- **Preferred Writing Tone**: ${preferredTone}
- **Strictly Avoid Inventions**: ${profile.writingPreferences?.avoidInventions ? 'YES (Strictly enforce zero hallucinations)' : 'NO'}
- **Preserve Natural Voice**: ${profile.writingPreferences?.preserveVoice ? 'YES' : 'NO'}

---

## Requested Response Format

Please structure your output as follows:

1. **Section 1: Critical Feedback & Suggestions**:
   - Highlight any vague, repetitive, or passive phrasing.
   - Suggest 3 concrete wording improvements that maintain 100% factual accuracy.

2. **Section 2: Complete Revised Profile JSON**:
   - Provide the complete updated profile JSON inside a markdown codeblock \`\`\`json ... \`\`\` using this exact profile data as its base.

---

### Profile JSON Source Code for Copy/Paste Editing:

\`\`\`json
${JSON.stringify(profile, null, 2)}
\`\`\`
`;
}

/**
 * Triggers browser download of the Markdown review package
 */
export function downloadAIReviewPackage(profile: ProfileData): void {
  const content = generateAIReviewMarkdown(profile);
  const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `career-evidence-ai-review-${profile.name.toLowerCase().replace(/\s+/g, '-')}.md`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
