# Content Model Documentation

## Profile Schema
All portfolio content is structured around a unified schema defined in `src/types/profile.ts`.

### Core Entities
1. **Profile**: Candidate basic info, headline, summary, contact details, and writing preferences.
2. **ExperienceItem**: Work positions with company, role, responsibilities, technologies, and linked evidence IDs.
3. **ProjectItem**: Open source projects and case studies with problem, approach, result, technologies, and URLs.
4. **CourseItem**: Certifications and training courses with issuer, date, and related skills.
5. **SkillCategory**: Groupings of skills (e.g. AI & Automation, Systems Integration).
6. **EvidenceItem**: Verified items supporting specific skills.

### Bilingual Text Pattern
```typescript
export type BilingualText = {
  en: string;
  pt: string;
};
```
