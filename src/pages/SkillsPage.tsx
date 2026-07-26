import React, { useState } from 'react';
import { ProfileData } from '../types/profile';
import { useLanguage } from '../lib/languageContext';
import { Badge } from '../components/Badge';
import { Award, CheckCircle2, Cpu, Shield, Search } from 'lucide-react';

interface SkillsPageProps {
  profile: ProfileData;
}

export const SkillsPage: React.FC<SkillsPageProps> = ({ profile }) => {
  const { language, t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSkillFilter, setSelectedSkillFilter] = useState<string | null>(null);

  // Group evidence by skill name
  const filteredCategories = profile.skillCategories.map((cat) => {
    const matchingSkills = cat.skills.filter((sk) => {
      if (searchTerm && !sk.toLowerCase().includes(searchTerm.toLowerCase())) return false;
      if (selectedSkillFilter && sk !== selectedSkillFilter) return false;
      return true;
    });
    return { ...cat, skills: matchingSkills };
  }).filter((cat) => cat.skills.length > 0);

  return (
    <div className="max-w-5xl mx-auto space-y-8 py-8">
      
      {/* Header */}
      <div className="space-y-3 border-b border-slate-800 pb-6">
        <h1 className="text-3xl font-extrabold text-slate-100 flex items-center gap-3">
          <Award className="w-8 h-8 text-emerald-400" />
          <span>{language === 'en' ? 'Skills & Evidence Matrix' : 'Matriz de Habilidades & Evidências'}</span>
        </h1>
        <p className="text-slate-400 text-sm">
          {language === 'en'
            ? 'Clear technical skills mapped directly to real production evidence and project work. No arbitrary percentages or progress bars.'
            : 'Habilidades técnicas mapeadas diretamente a evidências reais de produção. Sem porcentagens arbitrárias.'}
        </p>
      </div>

      {/* Search & Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-900 border border-slate-800 rounded-xl p-4">
        
        <div className="relative flex-1 min-w-[240px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder={language === 'en' ? 'Search skill name...' : 'Buscar habilidade...'}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-800 text-slate-100 border border-slate-700 rounded-lg pl-9 pr-4 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {selectedSkillFilter && (
          <button
            onClick={() => setSelectedSkillFilter(null)}
            className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-mono"
          >
            {language === 'en' ? 'Clear Selected Skill' : 'Limpar Habilidade'} [{selectedSkillFilter}]
          </button>
        )}

      </div>

      {/* Skill Categories */}
      <div className="space-y-8">
        {filteredCategories.map((cat) => (
          <div key={cat.id} className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-6">
            <h2 className="text-lg font-bold text-slate-100 border-b border-slate-800 pb-3 flex items-center gap-2">
              <Cpu className="w-5 h-5 text-blue-400" />
              <span>{t(cat.name)}</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {cat.skills.map((skillName) => {
                // Find evidence items supporting this skill
                const supportingEvidence = profile.evidence.filter((e) =>
                  e.skillNames.includes(skillName)
                );

                return (
                  <div
                    key={skillName}
                    onClick={() => setSelectedSkillFilter(skillName === selectedSkillFilter ? null : skillName)}
                    className={`rounded-xl border p-4 space-y-3 cursor-pointer transition-all ${
                      selectedSkillFilter === skillName
                        ? 'bg-blue-950/40 border-blue-500/80 shadow-md'
                        : 'bg-slate-950/60 border-slate-800/80 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-bold text-slate-200 text-base flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>{skillName}</span>
                      </h3>
                      <span className="text-[10px] font-mono font-semibold text-slate-400 bg-slate-800 px-2 py-0.5 rounded">
                        {supportingEvidence.length} {language === 'en' ? 'Evidence' : 'Evidências'}
                      </span>
                    </div>

                    {supportingEvidence.length > 0 ? (
                      <div className="space-y-1.5 pt-1">
                        {supportingEvidence.map((evi) => (
                          <div key={evi.id} className="text-xs bg-slate-900 border border-slate-800/80 rounded-lg p-2 text-slate-300">
                            <p className="font-semibold text-slate-200">{t(evi.title)}</p>
                            <p className="text-[11px] text-slate-400 leading-snug mt-0.5">{t(evi.description)}</p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs text-slate-500 italic">
                        {language === 'en' ? 'Core skill applied across enterprise tasks' : 'Habilidade principal aplicada em tarefas corporativas'}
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
