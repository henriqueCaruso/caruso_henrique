import React, { useState } from 'react';
import { ProfileData, ProjectVisibility } from '../types/profile';
import { useLanguage } from '../lib/languageContext';
import { Badge } from '../components/Badge';
import { FolderGit2, ExternalLink, Github, Award, Filter, Shield, Lightbulb, CheckCircle, AlertCircle } from 'lucide-react';

interface ProjectsPageProps {
  profile: ProfileData;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({ profile }) => {
  const { language, t } = useLanguage();
  const [filterVisibility, setFilterVisibility] = useState<string>('all');
  const [selectedTech, setSelectedTech] = useState<string>('all');

  // Extract all unique technologies
  const allTechs = Array.from(
    new Set(profile.projects.flatMap((p) => p.technologies))
  ).sort();

  const filteredProjects = profile.projects.filter((p) => {
    if (filterVisibility !== 'all' && p.visibility !== filterVisibility) return false;
    if (selectedTech !== 'all' && !p.technologies.includes(selectedTech)) return false;
    return true;
  });

  return (
    <div className="max-w-6xl mx-auto space-y-8 py-8">
      
      {/* Header */}
      <div className="space-y-3 border-b border-slate-800 pb-6">
        <h1 className="text-3xl font-extrabold text-slate-100 flex items-center gap-3">
          <FolderGit2 className="w-8 h-8 text-blue-400" />
          <span>{language === 'en' ? 'Projects & Case Studies' : 'Projetos & Casos de Estudo'}</span>
        </h1>
        <p className="text-slate-400 text-sm">
          {language === 'en'
            ? 'Open-source software, enterprise applied AI, and system integration case studies.'
            : 'Softwares open-source, IA aplicada corporativa e casos de integração de sistemas.'}
        </p>
      </div>

      {/* Filter Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-900 border border-slate-800 rounded-xl p-4 text-xs">
        
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-slate-400 font-semibold flex items-center gap-1 font-mono">
            <Filter className="w-3.5 h-3.5 text-blue-400" />
            <span>{language === 'en' ? 'Visibility:' : 'Visibilidade:'}</span>
          </span>
          {['all', 'public', 'case_study', 'private'].map((vis) => (
            <button
              key={vis}
              onClick={() => setFilterVisibility(vis)}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
                filterVisibility === vis
                  ? 'bg-blue-600 text-white font-semibold'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {vis === 'all'
                ? language === 'en' ? 'All' : 'Todos'
                : vis === 'public'
                ? 'Open Source'
                : vis === 'case_study'
                ? 'Case Study'
                : 'Private'}
            </button>
          ))}
        </div>

        {/* Tech Selector */}
        <div className="flex items-center gap-2">
          <span className="text-slate-400 font-semibold font-mono">Tech:</span>
          <select
            value={selectedTech}
            onChange={(e) => setSelectedTech(e.target.value)}
            className="bg-slate-800 text-slate-200 border border-slate-700 rounded-lg px-3 py-1.5 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">{language === 'en' ? 'All Technologies' : 'Todas Tecnologias'}</option>
            {allTechs.map((tech) => (
              <option key={tech} value={tech}>
                {tech}
              </option>
            ))}
          </select>
        </div>

      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredProjects.map((project) => {
          const linkedEvidence = profile.evidence.filter((e) =>
            project.evidenceIds?.includes(e.id)
          );

          return (
            <div
              key={project.id}
              className="rounded-2xl bg-slate-900 border border-slate-800 p-6 flex flex-col justify-between space-y-6 hover:border-slate-700/80 transition-all shadow-md"
            >
              <div className="space-y-4">
                
                {/* Visibility Badge & Title */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <Badge
                      variant={
                        project.visibility === 'public'
                          ? 'emerald'
                          : project.visibility === 'case_study'
                          ? 'blue'
                          : 'slate'
                      }
                    >
                      {project.visibility === 'public'
                        ? 'OPEN SOURCE'
                        : project.visibility === 'case_study'
                        ? 'CASE STUDY'
                        : 'CONFIDENTIAL / PRIVATE'}
                    </Badge>
                    {project.featured && (
                      <span className="text-[10px] font-mono text-amber-400 bg-amber-950/60 border border-amber-800/60 px-2 py-0.5 rounded font-semibold">
                        FEATURED
                      </span>
                    )}
                  </div>
                  <h2 className="text-xl font-bold text-slate-100">{t(project.title)}</h2>
                  <p className="text-sm text-slate-300 font-medium">{t(project.shortDescription)}</p>
                </div>

                {/* Problem, Approach, Result Breakdown */}
                <div className="space-y-3 bg-slate-950/60 border border-slate-800/80 rounded-xl p-4 text-xs leading-relaxed">
                  <div className="space-y-1">
                    <p className="font-semibold text-rose-400 flex items-center gap-1.5 font-mono">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{language === 'en' ? 'Problem:' : 'Problema:'}</span>
                    </p>
                    <p className="text-slate-300">{t(project.problem)}</p>
                  </div>

                  <div className="space-y-1 pt-2 border-t border-slate-800/60">
                    <p className="font-semibold text-blue-400 flex items-center gap-1.5 font-mono">
                      <Lightbulb className="w-3.5 h-3.5" />
                      <span>{language === 'en' ? 'Approach:' : 'Abordagem:'}</span>
                    </p>
                    <p className="text-slate-300">{t(project.approach)}</p>
                  </div>

                  <div className="space-y-1 pt-2 border-t border-slate-800/60">
                    <p className="font-semibold text-emerald-400 flex items-center gap-1.5 font-mono">
                      <CheckCircle className="w-3.5 h-3.5" />
                      <span>{language === 'en' ? 'Result:' : 'Resultado:'}</span>
                    </p>
                    <p className="text-slate-300">{t(project.result)}</p>
                  </div>
                </div>

                {/* Technologies */}
                <div className="space-y-1.5">
                  <h4 className="text-[11px] font-mono uppercase tracking-wider text-slate-400 font-semibold">
                    {language === 'en' ? 'Technologies Used' : 'Tecnologias Utilizadas'}
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="slate" size="sm">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Evidence Links */}
                {linkedEvidence.length > 0 && (
                  <div className="pt-2">
                    <div className="flex items-center gap-1 text-[11px] font-mono text-emerald-400 font-semibold mb-1">
                      <Award className="w-3.5 h-3.5" />
                      <span>{language === 'en' ? 'Evidence Reference' : 'Referência de Evidência'}</span>
                    </div>
                    {linkedEvidence.map((e) => (
                      <p key={e.id} className="text-xs text-slate-400 bg-slate-950 p-2 rounded border border-slate-800">
                        {t(e.title)}
                      </p>
                    ))}
                  </div>
                )}

              </div>

              {/* Action Links */}
              <div className="flex items-center gap-3 pt-4 border-t border-slate-800">
                {project.repositoryUrl && (
                  <a
                    href={project.repositoryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-colors"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>Repository</span>
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Live Website</span>
                  </a>
                )}
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
};
