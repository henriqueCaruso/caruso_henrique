import React from 'react';
import { Link } from 'react-router-dom';
import { ProfileData } from '../types/profile';
import { useLanguage } from '../lib/languageContext';
import { Badge } from '../components/Badge';
import {
  Briefcase,
  FolderGit2,
  FileText,
  Github,
  Linkedin,
  ArrowRight,
  GraduationCap,
  ExternalLink,
  Mail,
  MapPin,
  CheckCircle2,
  Terminal,
  Cpu,
  Layers,
  Sparkles
} from 'lucide-react';

interface HomeProps {
  profile: ProfileData;
}

export const Home: React.FC<HomeProps> = ({ profile }) => {
  const { language, t, tList } = useLanguage();

  const featuredProjects = profile.projects.filter((p) => p.featured).slice(0, 3);
  const featuredCourses = profile.courses.filter((c) => c.featured).slice(0, 3);
  const selectedEvidence = profile.evidence.slice(0, 4);

  return (
    <div className="space-y-16 py-10 max-w-5xl mx-auto">
      
      {/* Editorial Hero Section */}
      <section className="space-y-6 pt-2 pb-6 border-b border-slate-800/80">
        <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
          <MapPin className="w-3.5 h-3.5 text-slate-400" />
          <span>{t(profile.contact.location)}</span>
        </div>

        <div className="space-y-3">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-100">
            {profile.name}
          </h1>
          <p className="text-xl sm:text-2xl font-medium text-slate-300 max-w-3xl leading-snug">
            {t(profile.headline)}
          </p>
        </div>

        <p className="text-slate-400 text-base sm:text-lg leading-relaxed max-w-3xl">
          {t(profile.shortIntro)}
        </p>

        {/* Primary Actions */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Link
            to="/experience"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded bg-slate-100 hover:bg-white text-slate-900 font-semibold text-sm transition-colors shadow-sm"
          >
            <Briefcase className="w-4 h-4 text-slate-900" />
            <span>{language === 'en' ? 'View Experience' : 'Ver Experiência'}</span>
          </Link>

          <Link
            to="/projects"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded bg-slate-800/90 hover:bg-slate-700 text-slate-200 font-medium text-sm border border-slate-700/80 transition-colors"
          >
            <FolderGit2 className="w-4 h-4 text-slate-300" />
            <span>{language === 'en' ? 'View Projects' : 'Ver Projetos'}</span>
          </Link>

          <Link
            to="/resume"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded bg-slate-800/90 hover:bg-slate-700 text-slate-200 font-medium text-sm border border-slate-700/80 transition-colors"
          >
            <FileText className="w-4 h-4 text-slate-300" />
            <span>{language === 'en' ? 'Resume' : 'Currículo'}</span>
          </Link>

          <div className="flex items-center gap-2 pl-2">
            <a
              href={profile.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-colors"
              title="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={profile.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-colors"
              title="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* 1. Current Focus */}
      <section className="space-y-4">
        <h2 className="text-xs font-mono uppercase tracking-widest text-slate-400 font-semibold">
          {language === 'en' ? 'Current Focus & Specialization' : 'Foco Atual & Especialização'}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-1">
          <div className="space-y-2 border-l-2 border-slate-700 pl-4">
            <h3 className="font-semibold text-slate-200 text-base">
              {language === 'en' ? 'Applied AI for Order Operations' : 'IA Aplicada para Operações de Pedidos'}
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              {language === 'en'
                ? 'Developing Python and AI pipelines that ingest inbound unstructured communications (emails, PDFs, portals) and map items into enterprise ERP databases.'
                : 'Desenvolvimento de pipelines de IA em Python que recebem comunicações não estruturadas (e-mails, PDFs, portais) e conectam dados a ERPs corporativos.'}
            </p>
          </div>

          <div className="space-y-2 border-l-2 border-slate-700 pl-4">
            <h3 className="font-semibold text-slate-200 text-base">
              {language === 'en' ? 'Enterprise Systems Integration' : 'Integração de Sistemas Corporativos'}
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              {language === 'en'
                ? 'End-to-end integration across SAP Integration Suite, SAP BTP, Dell Boomi, Concur, NetSuite, Ariba, Coupa, REST/SOAP APIs and SQL databases.'
                : 'Integrações de ponta a ponta com SAP Integration Suite, SAP BTP, Dell Boomi, Concur, NetSuite, Ariba, Coupa, APIs REST/SOAP e bancos de dados SQL.'}
            </p>
          </div>

          <div className="space-y-2 border-l-2 border-slate-700 pl-4">
            <h3 className="font-semibold text-slate-200 text-base">
              {language === 'en' ? 'Quality Assurance & Operations' : 'Qualidade de Integração e Operações'}
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              {language === 'en'
                ? 'High-volume error queue monitoring, root-cause analysis, migration QA for 1,000+ cloud integrations, and production stability.'
                : 'Monitoramento de filas de erro em alto volume, análise de causa raiz, QA de migração de +1.000 integrações na nuvem e estabilidade.'}
            </p>
          </div>
        </div>
      </section>

      {/* 2. Selected Experience Highlights */}
      <section className="space-y-6 pt-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h2 className="text-xs font-mono uppercase tracking-widest text-slate-400 font-semibold">
            {language === 'en' ? 'Selected Experience Highlights' : 'Destaques de Experiência'}
          </h2>
          <Link to="/experience" className="text-xs text-slate-300 hover:text-white flex items-center gap-1 font-medium">
            <span>{language === 'en' ? 'Full experience details' : 'Ver todas experiências'}</span>
            <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
          </Link>
        </div>

        <div className="space-y-6">
          {profile.experiences.map((exp) => (
            <div key={exp.id} className="group pb-6 border-b border-slate-800/50 last:border-0 last:pb-0 space-y-2">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <div className="flex items-baseline gap-2">
                  <h3 className="font-bold text-slate-100 text-lg">{t(exp.role)}</h3>
                  <span className="text-slate-400 font-medium">@ {exp.company}</span>
                </div>
                <span className="text-xs font-mono text-slate-400 shrink-0">
                  {t(exp.period)}
                </span>
              </div>

              <p className="text-sm text-slate-300 leading-relaxed max-w-3xl">
                {t(exp.summary)}
              </p>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {exp.technologies.slice(0, 6).map((tech) => (
                  <Badge key={tech} variant="slate" size="sm">
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Featured Projects */}
      <section className="space-y-6 pt-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h2 className="text-xs font-mono uppercase tracking-widest text-slate-400 font-semibold">
            {language === 'en' ? 'Featured Projects & Case Studies' : 'Projetos em Destaque'}
          </h2>
          <Link to="/projects" className="text-xs text-slate-300 hover:text-white flex items-center gap-1 font-medium">
            <span>{language === 'en' ? 'Browse all projects' : 'Ver todos os projetos'}</span>
            <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredProjects.map((project) => (
            <div key={project.id} className="p-5 rounded-lg bg-slate-900/60 border border-slate-800 flex flex-col justify-between gap-4 hover:border-slate-700 transition-colors">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono uppercase text-slate-400 font-bold">
                    {project.visibility === 'public'
                      ? 'OPEN SOURCE'
                      : project.visibility === 'case_study'
                      ? 'CASE STUDY'
                      : 'PRIVATE'}
                  </span>
                </div>
                <h3 className="font-bold text-slate-100 text-base leading-snug">{t(project.title)}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{t(project.shortDescription)}</p>
              </div>

              <div className="space-y-3 pt-2 border-t border-slate-800/80">
                <div className="flex flex-wrap gap-1">
                  {project.technologies.slice(0, 4).map((tech) => (
                    <Badge key={tech} variant="slate" size="sm">
                      {tech}
                    </Badge>
                  ))}
                </div>
                {project.repositoryUrl && (
                  <a
                    href={project.repositoryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-slate-300 hover:text-white font-medium"
                  >
                    <span>{language === 'en' ? 'Repository' : 'Repositório'}</span>
                    <ExternalLink className="w-3 h-3 text-slate-400" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Skills & Evidence Preview */}
      <section className="space-y-6 pt-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h2 className="text-xs font-mono uppercase tracking-widest text-slate-400 font-semibold">
            {language === 'en' ? 'Evidence-Backed Technical Capabilities' : 'Capacidades Técnicas Baseadas em Evidências'}
          </h2>
          <Link to="/skills" className="text-xs text-slate-300 hover:text-white flex items-center gap-1 font-medium">
            <span>{language === 'en' ? 'Skills matrix & evidence' : 'Ver matriz de habilidades'}</span>
            <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {selectedEvidence.map((evi) => (
            <div key={evi.id} className="p-5 rounded-lg bg-slate-900/60 border border-slate-800/80 space-y-2">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-bold text-slate-200 text-sm flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{t(evi.title)}</span>
                </h3>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">{t(evi.description)}</p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {evi.skillNames.map((s) => (
                  <span key={s} className="text-[11px] font-mono text-slate-400 bg-slate-800/60 px-2 py-0.5 rounded">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Selected Certifications */}
      <section className="space-y-4 pt-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h2 className="text-xs font-mono uppercase tracking-widest text-slate-400 font-semibold">
            {language === 'en' ? 'Certifications & Continuous Learning' : 'Certificações & Treinamentos'}
          </h2>
          <Link to="/courses" className="text-xs text-slate-300 hover:text-white flex items-center gap-1 font-medium">
            <span>{language === 'en' ? 'View all certifications' : 'Ver todas certificações'}</span>
            <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
          </Link>
        </div>

        <div className="divide-y divide-slate-800/80">
          {featuredCourses.map((crs) => (
            <div key={crs.id} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="space-y-0.5">
                <span className="text-[11px] font-mono text-slate-400 font-semibold">{crs.issuer}</span>
                <h3 className="font-semibold text-slate-200 text-sm">{t(crs.name)}</h3>
              </div>
              <span className="text-xs font-mono text-slate-400 shrink-0">{crs.issueDate}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Contact / Let's Connect */}
      <section className="rounded-xl border border-slate-800 bg-slate-900/50 p-8 text-left space-y-4">
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-slate-100">
            {language === 'en' ? 'Let’s Connect' : 'Entre em Contato'}
          </h2>
          <p className="text-slate-300 text-sm max-w-2xl leading-relaxed">
            {language === 'en'
              ? 'Open to discussions regarding systems integration, process automation, artificial intelligence analysis, or technical consulting.'
              : 'Aberto a conversas sobre integração de sistemas, automação de processos, análise de inteligência artificial ou consultoria técnica.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-slate-100 hover:bg-white text-slate-900 font-semibold text-sm transition-colors"
          >
            <Mail className="w-4 h-4 text-slate-900" />
            <span>{language === 'en' ? 'Contact Details' : 'Contato'}</span>
          </Link>

          <a
            href={profile.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium text-sm border border-slate-700/80 transition-colors"
          >
            <Linkedin className="w-4 h-4 text-slate-300" />
            <span>LinkedIn</span>
          </a>

          <a
            href={profile.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium text-sm border border-slate-700/80 transition-colors"
          >
            <Github className="w-4 h-4 text-slate-300" />
            <span>GitHub</span>
          </a>
        </div>
      </section>

    </div>
  );
};
