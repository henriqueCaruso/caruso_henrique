import React, { useState } from 'react';
import { ProfileData } from '../types/profile';
import { useLanguage } from '../lib/languageContext';
import { Badge } from '../components/Badge';
import { GraduationCap, ExternalLink, Filter, Calendar } from 'lucide-react';

interface CoursesPageProps {
  profile: ProfileData;
}

export const CoursesPage: React.FC<CoursesPageProps> = ({ profile }) => {
  const { language, t } = useLanguage();
  const [selectedIssuer, setSelectedIssuer] = useState<string>('all');

  const allIssuers = Array.from(new Set(profile.courses.map((c) => c.issuer))).sort();

  const filteredCourses = profile.courses.filter((course) => {
    if (selectedIssuer !== 'all' && course.issuer !== selectedIssuer) return false;
    return true;
  });

  return (
    <div className="max-w-4xl mx-auto space-y-8 py-8">
      
      {/* Header */}
      <div className="space-y-3 border-b border-slate-800 pb-6">
        <h1 className="text-3xl font-extrabold text-slate-100 flex items-center gap-3">
          <GraduationCap className="w-7 h-7 text-slate-300" />
          <span>{language === 'en' ? 'Certifications & Training' : 'Certificações & Treinamento'}</span>
        </h1>
        <p className="text-slate-400 text-sm max-w-2xl">
          {language === 'en'
            ? 'Continuous education in cloud platform integrations, artificial intelligence analysis, software quality, and enterprise databases.'
            : 'Educação contínua em integração de plataformas de nuvem, análise de inteligência artificial, qualidade de software e bancos corporativos.'}
        </p>
      </div>

      {/* Issuer Filter */}
      <div className="flex items-center justify-between gap-4 bg-slate-900/60 border border-slate-800/80 rounded-lg p-3 text-xs">
        <div className="flex items-center gap-2">
          <span className="text-slate-400 font-semibold font-mono flex items-center gap-1">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            <span>Issuer:</span>
          </span>
          <select
            value={selectedIssuer}
            onChange={(e) => setSelectedIssuer(e.target.value)}
            className="bg-slate-900 text-slate-200 border border-slate-800 rounded px-3 py-1 text-xs font-mono focus:outline-none"
          >
            <option value="all">{language === 'en' ? 'All Issuers' : 'Todos Emissores'}</option>
            {allIssuers.map((issuer) => (
              <option key={issuer} value={issuer}>
                {issuer}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Courses List */}
      <div className="divide-y divide-slate-800/80">
        {filteredCourses.map((course) => (
          <div
            key={course.id}
            className="py-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
          >
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold text-slate-300 uppercase">
                  {course.issuer}
                </span>
              </div>

              <h2 className="text-lg font-bold text-slate-100">{t(course.name)}</h2>
              <p className="text-xs text-slate-400 leading-relaxed">{t(course.description)}</p>

              <div className="flex flex-wrap gap-1.5 pt-2">
                {course.relatedSkills.map((sk) => (
                  <Badge key={sk} variant="slate" size="sm">
                    {sk}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:items-end gap-2 shrink-0">
              <span className="text-xs font-mono text-slate-400 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-slate-500" />
                <span>{course.issueDate}</span>
              </span>

              {course.credentialUrl && (
                <a
                  href={course.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-slate-300 hover:text-white font-medium underline"
                >
                  <span>{language === 'en' ? 'Credential' : 'Credencial'}</span>
                  <ExternalLink className="w-3 h-3 text-slate-400" />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
