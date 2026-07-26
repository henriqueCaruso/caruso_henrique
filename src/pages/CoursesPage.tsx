import React, { useState } from 'react';
import { ProfileData } from '../types/profile';
import { useLanguage } from '../lib/languageContext';
import { Badge } from '../components/Badge';
import { GraduationCap, ExternalLink, Filter, Calendar, Award } from 'lucide-react';

interface CoursesPageProps {
  profile: ProfileData;
}

export const CoursesPage: React.FC<CoursesPageProps> = ({ profile }) => {
  const { language, t } = useLanguage();
  const [selectedIssuer, setSelectedIssuer] = useState<string>('all');
  const [selectedSkill, setSelectedSkill] = useState<string>('all');

  const allIssuers = Array.from(new Set(profile.courses.map((c) => c.issuer))).sort();
  const allSkills = Array.from(new Set(profile.courses.flatMap((c) => c.relatedSkills))).sort();

  const filteredCourses = profile.courses.filter((course) => {
    if (selectedIssuer !== 'all' && course.issuer !== selectedIssuer) return false;
    if (selectedSkill !== 'all' && !course.relatedSkills.includes(selectedSkill)) return false;
    return true;
  });

  return (
    <div className="max-w-5xl mx-auto space-y-8 py-8">
      
      {/* Header */}
      <div className="space-y-3 border-b border-slate-800 pb-6">
        <h1 className="text-3xl font-extrabold text-slate-100 flex items-center gap-3">
          <GraduationCap className="w-8 h-8 text-blue-400" />
          <span>{language === 'en' ? 'Courses & Certifications' : 'Cursos & Certificações'}</span>
        </h1>
        <p className="text-slate-400 text-sm">
          {language === 'en'
            ? 'Verified technical education, cloud integration certifications, and continuous learning.'
            : 'Formação técnica verificada, certificações em integração e aprendizado contínuo.'}
        </p>
      </div>

      {/* Filtering Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-900 border border-slate-800 rounded-xl p-4 text-xs">
        
        {/* Issuer Filter */}
        <div className="flex items-center gap-2">
          <span className="text-slate-400 font-semibold font-mono flex items-center gap-1">
            <Filter className="w-3.5 h-3.5 text-blue-400" />
            <span>Issuer:</span>
          </span>
          <select
            value={selectedIssuer}
            onChange={(e) => setSelectedIssuer(e.target.value)}
            className="bg-slate-800 text-slate-200 border border-slate-700 rounded-lg px-3 py-1.5 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">{language === 'en' ? 'All Issuers' : 'Todos Emissores'}</option>
            {allIssuers.map((issuer) => (
              <option key={issuer} value={issuer}>
                {issuer}
              </option>
            ))}
          </select>
        </div>

        {/* Skill Filter */}
        <div className="flex items-center gap-2">
          <span className="text-slate-400 font-semibold font-mono">Related Skill:</span>
          <select
            value={selectedSkill}
            onChange={(e) => setSelectedSkill(e.target.value)}
            className="bg-slate-800 text-slate-200 border border-slate-700 rounded-lg px-3 py-1.5 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">{language === 'en' ? 'All Skills' : 'Todas Habilidades'}</option>
            {allSkills.map((sk) => (
              <option key={sk} value={sk}>
                {sk}
              </option>
            ))}
          </select>
        </div>

      </div>

      {/* Courses List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredCourses.map((course) => (
          <div
            key={course.id}
            className="rounded-2xl bg-slate-900 border border-slate-800 p-6 flex flex-col justify-between space-y-4 shadow-md"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-mono font-bold text-blue-400 uppercase tracking-wide">
                  {course.issuer}
                </span>
                <span className="text-xs font-mono text-slate-400 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{course.issueDate}</span>
                </span>
              </div>

              <h2 className="text-lg font-bold text-slate-100 leading-snug">{t(course.name)}</h2>
              <p className="text-xs text-slate-300 leading-relaxed">{t(course.description)}</p>

              <div className="space-y-1.5 pt-2">
                <h4 className="text-[11px] font-mono text-slate-400 font-semibold uppercase">
                  {language === 'en' ? 'Related Skills' : 'Habilidades Relacionadas'}
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {course.relatedSkills.map((sk) => (
                    <Badge key={sk} variant="slate" size="sm">
                      {sk}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>

            {course.credentialUrl && (
              <div className="pt-3 border-t border-slate-800">
                <a
                  href={course.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-blue-400 hover:underline font-semibold"
                >
                  <span>{language === 'en' ? 'View Credential' : 'Ver Credencial'}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </div>
        ))}
      </div>

    </div>
  );
};
