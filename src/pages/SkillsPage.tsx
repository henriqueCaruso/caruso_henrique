import React, { useState } from 'react';
import { ProfileData } from '../types/profile';
import { useLanguage } from '../lib/languageContext';
import { Badge } from '../components/Badge';
import { Award, CheckCircle2, Search, Cpu } from 'lucide-react';

interface SkillsPageProps {
  profile: ProfileData;
}

export const SkillsPage: React.FC<SkillsPageProps> = ({ profile }) => {
  const { language, t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCategories = profile.skillCategories.map((cat) => {
    const matchingSkills = cat.skills.filter((sk) => {
      if (!searchTerm) return true;
      return sk.toLowerCase().includes(searchTerm.toLowerCase());
    });
    return { ...cat, skills: matchingSkills };
  }).filter((cat) => cat.skills.length > 0);

  return (
    <div className="max-w-4xl mx-auto space-y-8 py-8">
      
      {/* Header */}
      <div className="space-y-3 border-b border-slate-800 pb-6">
        <h1 className="text-3xl font-extrabold text-slate-100 flex items-center gap-3">
          <Award className="w-7 h-7 text-slate-300" />
          <span>{language === 'en' ? 'Skills & Production Evidence' : 'Habilidades & Evidências de Produção'}</span>
        </h1>
        <p className="text-slate-400 text-sm max-w-2xl">
          {language === 'en'
            ? 'Technical competencies mapped directly to real enterprise deployments, API integrations, and verifiable deliverables.'
            : 'Competências técnicas mapeadas diretamente a implantações corporativas reais, integrações e entregas verificáveis.'}
        </p>
      </div>

      {/* Search Input */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
        <input
          type="text"
          placeholder={language === 'en' ? 'Search skill name...' : 'Buscar habilidade...'}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-slate-900 text-slate-100 border border-slate-800 rounded-lg pl-9 pr-4 py-2 text-xs focus:outline-none focus:border-slate-700"
        />
      </div>

      {/* Skill Categories */}
      <div className="space-y-10">
        {filteredCategories.map((cat) => (
          <div key={cat.id} className="space-y-4">
            <h2 className="text-lg font-bold text-slate-100 border-b border-slate-800/80 pb-2 flex items-center gap-2">
              <Cpu className="w-4 h-4 text-slate-400" />
              <span>{t(cat.name)}</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {cat.skills.map((skillName) => {
                const supportingEvidence = profile.evidence.filter((e) =>
                  e.skillNames.includes(skillName)
                );

                return (
                  <div
                    key={skillName}
                    className="p-4 rounded-lg bg-slate-900/50 border border-slate-800 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-bold text-slate-200 text-sm flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>{skillName}</span>
                      </h3>
                      <span className="text-[10px] font-mono text-slate-400 bg-slate-800/80 px-2 py-0.5 rounded">
                        {supportingEvidence.length} {language === 'en' ? 'Evidence' : 'Evidências'}
                      </span>
                    </div>

                    {supportingEvidence.length > 0 ? (
                      <div className="space-y-1.5 pt-1">
                        {supportingEvidence.map((evi) => (
                          <div key={evi.id} className="text-xs bg-slate-950/80 border border-slate-800/80 rounded p-2 text-slate-300 space-y-0.5">
                            <p className="font-semibold text-slate-200">{t(evi.title)}</p>
                            <p className="text-[11px] text-slate-400 leading-snug">{t(evi.description)}</p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs text-slate-400">
                        {language === 'en' ? 'Applied in high-volume enterprise systems and automation workflows.' : 'Aplicado em sistemas corporativos de alto volume e automações.'}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
