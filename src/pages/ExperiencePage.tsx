import React from 'react';
import { ProfileData } from '../types/profile';
import { useLanguage } from '../lib/languageContext';
import { Badge } from '../components/Badge';
import { Briefcase, MapPin, Calendar, CheckCircle2, Award } from 'lucide-react';

interface ExperiencePageProps {
  profile: ProfileData;
}

export const ExperiencePage: React.FC<ExperiencePageProps> = ({ profile }) => {
  const { language, t, tList } = useLanguage();

  return (
    <div className="max-w-4xl mx-auto space-y-8 py-8">
      
      <div className="space-y-3 border-b border-slate-800 pb-6">
        <h1 className="text-3xl font-extrabold text-slate-100 flex items-center gap-3">
          <Briefcase className="w-8 h-8 text-blue-400" />
          <span>{language === 'en' ? 'Professional Experience' : 'Experiência Profissional'}</span>
        </h1>
        <p className="text-slate-400 text-sm">
          {language === 'en'
            ? 'Detailed record of roles, responsibilities, enterprise systems, and supporting evidence.'
            : 'Registro detalhado de cargos, responsabilidades, sistemas corporativos e evidências.'}
        </p>
      </div>

      <div className="space-y-8">
        {profile.experiences.map((exp) => {
          const linkedEvidence = profile.evidence.filter((e) =>
            exp.evidenceIds?.includes(e.id)
          );

          return (
            <div
              key={exp.id}
              className="rounded-2xl bg-slate-900 border border-slate-800 p-6 sm:p-8 space-y-6 shadow-md"
            >
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-slate-800 pb-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-3">
                    <h2 className="text-xl font-bold text-slate-100">{t(exp.role)}</h2>
                    {exp.isCurrent && (
                      <Badge variant="emerald">
                        {language === 'en' ? 'Current Role' : 'Cargo Atual'}
                      </Badge>
                    )}
                  </div>
                  <p className="text-base font-semibold text-blue-400">{exp.company}</p>
                </div>

                <div className="flex flex-col sm:items-end gap-1 text-xs text-slate-400 font-mono">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-slate-500" />
                    <span>{t(exp.period)}</span>
                  </div>
                  {exp.location && (
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-500" />
                      <span>{t(exp.location)}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Summary */}
              <p className="text-slate-300 text-sm leading-relaxed font-medium">
                {t(exp.summary)}
              </p>

              {/* Responsibilities */}
              <div className="space-y-3">
                <h3 className="text-xs uppercase tracking-wider font-mono font-semibold text-slate-400">
                  {language === 'en' ? 'Key Responsibilities & Deliverables' : 'Principais Responsabilidades & Entregas'}
                </h3>
                <ul className="space-y-2">
                  {tList(exp.responsibilities).map((resp, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                      <span className="leading-snug">{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technologies */}
              <div className="space-y-2 pt-2 border-t border-slate-800/80">
                <h3 className="text-xs uppercase tracking-wider font-mono font-semibold text-slate-400">
                  {language === 'en' ? 'Technologies & Systems' : 'Tecnologias & Sistemas'}
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {exp.technologies.map((tech) => (
                    <Badge key={tech} variant="slate" size="sm">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Linked Evidence */}
              {linkedEvidence.length > 0 && (
                <div className="rounded-xl bg-slate-950/60 border border-slate-800 p-4 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400">
                    <Award className="w-4 h-4" />
                    <span>{language === 'en' ? 'Associated Evidence' : 'Evidências Associadas'}</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {linkedEvidence.map((evi) => (
                      <div key={evi.id} className="text-xs text-slate-300 bg-slate-900 border border-slate-800/80 rounded-lg p-2.5">
                        <p className="font-semibold text-slate-200">{t(evi.title)}</p>
                        <p className="text-[11px] text-slate-400 mt-0.5 line-clamp-2">{t(evi.description)}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          );
        })}
      </div>

    </div>
  );
};
