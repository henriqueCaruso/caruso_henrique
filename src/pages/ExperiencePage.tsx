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
    <div className="max-w-4xl mx-auto space-y-10 py-8">
      
      {/* Editorial Header */}
      <div className="space-y-3 border-b border-slate-800 pb-6">
        <h1 className="text-3xl font-extrabold text-slate-100 flex items-center gap-3">
          <Briefcase className="w-7 h-7 text-slate-300" />
          <span>{language === 'en' ? 'Professional Experience' : 'Experiência Profissional'}</span>
        </h1>
        <p className="text-slate-400 text-sm max-w-2xl">
          {language === 'en'
            ? 'Career timeline detailing roles in systems integration, AI operations, cloud automation, and high-volume enterprise software.'
            : 'Linha do tempo detalhando cargos em integração de sistemas, operações de IA, automação na nuvem e softwares corporativos.'}
        </p>
      </div>

      {/* Experience Timeline */}
      <div className="space-y-10">
        {profile.experiences.map((exp) => {
          const linkedEvidence = profile.evidence.filter((e) =>
            exp.evidenceIds?.includes(e.id)
          );

          return (
            <article
              key={exp.id}
              className="pb-10 border-b border-slate-800/80 last:border-0 space-y-5"
            >
              {/* Header Info */}
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                <div className="space-y-1">
                  <h2 className="text-2xl font-bold text-slate-100">{t(exp.role)}</h2>
                  <p className="text-base font-semibold text-slate-300">{exp.company}</p>
                </div>

                <div className="flex flex-col sm:items-end gap-1 text-xs text-slate-400 font-mono shrink-0">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-slate-500" />
                    <span>{t(exp.period)}</span>
                  </span>
                  {exp.location && (
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-500" />
                      <span>{t(exp.location)}</span>
                    </span>
                  )}
                </div>
              </div>

              {/* Summary */}
              <p className="text-slate-300 text-sm leading-relaxed max-w-3xl">
                {t(exp.summary)}
              </p>

              {/* Key Deliverables */}
              <div className="space-y-3 pt-2">
                <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold">
                  {language === 'en' ? 'Deliverables & Impact' : 'Entregas & Impacto'}
                </h3>
                <ul className="space-y-2">
                  {tList(exp.responsibilities).map((resp, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-slate-300 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technologies */}
              <div className="space-y-2 pt-2">
                <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold">
                  {language === 'en' ? 'Systems & Stack' : 'Sistemas & Tecnologias'}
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
                <div className="rounded-lg bg-slate-900/80 border border-slate-800 p-4 space-y-2 mt-2">
                  <div className="flex items-center gap-2 text-xs font-semibold font-mono text-emerald-400">
                    <Award className="w-4 h-4" />
                    <span>{language === 'en' ? 'Supporting Production Evidence' : 'Evidências de Produção Associadas'}</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                    {linkedEvidence.map((evi) => (
                      <div key={evi.id} className="text-xs text-slate-300 bg-slate-950/80 border border-slate-800/80 rounded p-2.5 space-y-1">
                        <p className="font-semibold text-slate-200">{t(evi.title)}</p>
                        <p className="text-[11px] text-slate-400 leading-snug">{t(evi.description)}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </article>
          );
        })}
      </div>

    </div>
  );
};
