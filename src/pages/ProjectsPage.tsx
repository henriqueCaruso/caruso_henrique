import React, { useState } from 'react';
import { ProfileData } from '../types/profile';
import { useLanguage } from '../lib/languageContext';
import { Badge } from '../components/Badge';
import { FolderGit2, ExternalLink, Github, Filter, AlertCircle, Lightbulb, CheckCircle2 } from 'lucide-react';

interface ProjectsPageProps {
  profile: ProfileData;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({ profile }) => {
  const { language, t } = useLanguage();
  const [filterVisibility, setFilterVisibility] = useState<string>('all');
  const [selectedTech, setSelectedTech] = useState<string>('all');

  const allTechs = Array.from(
    new Set(profile.projects.flatMap((p) => p.technologies))
  ).sort();

  const filteredProjects = profile.projects.filter((p) => {
    if (filterVisibility !== 'all' && p.visibility !== filterVisibility) return false;
    if (selectedTech !== 'all' && !p.technologies.includes(selectedTech)) return false;
    return true;
  });

  return (
    <div className="max-w-5xl mx-auto space-y-8 py-8">
      
      {/* Header */}
      <div className="space-y-3 border-b border-slate-800 pb-6">
        <h1 className="text-3xl font-extrabold text-slate-100 flex items-center gap-3">
          <FolderGit2 className="w-7 h-7 text-slate-300" />
          <span>{language === 'en' ? 'Projects & Case Studies' : 'Projetos & Casos de Estudo'}</span>
        </h1>
        <p className="text-slate-400 text-sm max-w-2xl">
          {language === 'en'
            ? 'Open-source tooling, enterprise AI pipelines, and system integration architectures.'
            : 'Ferramentas open-source, pipelines de IA corporativa e arquiteturas de integração de sistemas.'}
        </p>
      </div>

      {/* Filter Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-900/60 border border-slate-800/80 rounded-lg p-3 text-xs">
        
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-slate-400 font-semibold font-mono flex items-center gap-1">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            <span>{language === 'en' ? 'Category:' : 'Categoria:'}</span>
          </span>
          {['all', 'public', 'case_study', 'private'].map((vis) => (
            <button
              key={vis}
              onClick={() => setFilterVisibility(vis)}
              className={`px-3 py-1 rounded font-medium transition-colors ${
                filterVisibility === vis
                  ? 'bg-slate-800 text-white font-semibold border border-slate-700'
                  : 'text-slate-400 hover:text-slate-200'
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
          <span className="text-slate-400 font-mono font-semibold">Stack:</span>
          <select
            value={selectedTech}
            onChange={(e) => setSelectedTech(e.target.value)}
            className="bg-slate-900 text-slate-200 border border-slate-800 rounded px-2.5 py-1 text-xs font-mono focus:outline-none"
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
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            className="rounded-lg bg-slate-900/50 border border-slate-800 p-6 flex flex-col justify-between space-y-6 hover:border-slate-700/80 transition-colors"
          >
            <div className="space-y-4">
              
              {/* Visibility & Title */}
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono font-bold text-slate-400 uppercase">
                    {project.visibility === 'public'
                      ? 'OPEN SOURCE'
                      : project.visibility === 'case_study'
                      ? 'CASE STUDY'
                      : 'CONFIDENTIAL / PRIVATE'}
                  </span>
                </div>
                <h2 className="text-xl font-bold text-slate-100">{t(project.title)}</h2>
                <p className="text-sm text-slate-300 leading-relaxed">{t(project.shortDescription)}</p>
              </div>

              {/* Problem, Approach, Result */}
              <div className="space-y-3 bg-slate-950/70 border border-slate-800/80 rounded p-4 text-xs leading-relaxed">
                <div className="space-y-1">
                  <p className="font-semibold text-slate-300 flex items-center gap-1.5 font-mono">
                    <AlertCircle className="w-3.5 h-3.5 text-rose-400" />
                    <span>{language === 'en' ? 'Problem:' : 'Problema:'}</span>
                  </p>
                  <p className="text-slate-400">{t(project.problem)}</p>
                </div>

                <div className="space-y-1 pt-2 border-t border-slate-800/60">
                  <p className="font-semibold text-slate-300 flex items-center gap-1.5 font-mono">
                    <Lightbulb className="w-3.5 h-3.5 text-blue-400" />
                    <span>{language === 'en' ? 'Approach:' : 'Abordagem:'}</span>
                  </p>
                  <p className="text-slate-400">{t(project.approach)}</p>
                </div>

                <div className="space-y-1 pt-2 border-t border-slate-800/60">
                  <p className="font-semibold text-slate-300 flex items-center gap-1.5 font-mono">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{language === 'en' ? 'Result:' : 'Resultado:'}</span>
                  </p>
                  <p className="text-slate-400">{t(project.result)}</p>
                </div>
              </div>

              {/* Technologies */}
              <div className="space-y-1.5">
                <h4 className="text-[11px] font-mono uppercase text-slate-400 font-semibold">
                  {language === 'en' ? 'Stack & Tools' : 'Tecnologias'}
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <Badge key={tech} variant="slate" size="sm">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>

            </div>

            {/* Actions */}
            <div className="flex items-center gap-3 pt-4 border-t border-slate-800">
              {project.repositoryUrl && (
                <a
                  href={project.repositoryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-colors"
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
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-slate-100 hover:bg-white text-slate-900 text-xs font-semibold transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Live Project</span>
                </a>
              )}
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};
