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
  Award,
  CheckCircle2,
  GraduationCap,
  ExternalLink,
  ShieldCheck,
  Mail,
  Cpu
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
    <div className="space-y-16 py-8">
      
      {/* Hero Section */}
      <section className="relative rounded-2xl bg-gradient-to-b from-slate-800/80 to-slate-900 border border-slate-700/80 p-6 sm:p-10 md:p-12 shadow-xl overflow-hidden">
        <div className="max-w-4xl space-y-6">
          
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/80 border border-blue-800/80 text-blue-300 text-xs font-mono font-medium">
            <Cpu className="w-3.5 h-3.5 text-blue-400" />
            <span>{t(profile.contact.location)}</span>
          </div>

          <div className="space-y-3">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-slate-100">
              {profile.name}
            </h1>
            <p className="text-lg sm:text-xl font-medium text-blue-400 leading-snug">
              {t(profile.headline)}
            </p>
          </div>

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-3xl">
            {t(profile.shortIntro)}
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              to="/experience"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-colors shadow-md"
            >
              <Briefcase className="w-4 h-4" />
              <span>{language === 'en' ? 'View Experience' : 'Ver Experiência'}</span>
            </Link>

            <Link
              to="/projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-100 font-semibold text-sm border border-slate-700 transition-colors"
            >
              <FolderGit2 className="w-4 h-4 text-blue-400" />
              <span>{language === 'en' ? 'View Projects' : 'Ver Projetos'}</span>
            </Link>

            <Link
              to="/resume"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-sm border border-slate-700 transition-colors"
            >
              <FileText className="w-4 h-4 text-emerald-400" />
              <span>{language === 'en' ? 'Download Resume' : 'Baixar Currículo'}</span>
            </Link>

            <div className="flex items-center gap-2 pl-2">
              <a
                href={profile.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-colors"
                title="GitHub (Placeholder)"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={profile.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-colors"
                title="LinkedIn (Placeholder)"
              >
                <Linkedin className="w-4 h-4 text-blue-400" />
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* Current Professional Focus */}
      <section className="space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <Cpu className="w-5 h-5 text-blue-400" />
            <span>{language === 'en' ? 'Current Focus & Specialization' : 'Foco Profissional Atual'}</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-xl bg-slate-900 border border-slate-800 p-5 space-y-2">
            <h3 className="font-semibold text-slate-200 text-base">
              {language === 'en' ? 'Applied AI for Order Operations' : 'IA Aplicada para Operações de Pedidos'}
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              {language === 'en'
                ? 'Developing Python routines connecting incoming B2B communications, documents and portals directly into core ERPs.'
                : 'Desenvolvimento de rotinas em Python conectando comunicações B2B, documentos e portais diretamente aos ERPs.'}
            </p>
          </div>

          <div className="rounded-xl bg-slate-900 border border-slate-800 p-5 space-y-2">
            <h3 className="font-semibold text-slate-200 text-base">
              {language === 'en' ? 'Enterprise Systems Integration' : 'Integração de Sistemas Corporativos'}
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              {language === 'en'
                ? 'Proven track record with SAP BTP, SAP Concur, NetSuite, Dell Boomi, Ariba, Coupa, REST, SOAP and SQL.'
                : 'Experiência sólida em SAP BTP, SAP Concur, NetSuite, Dell Boomi, Ariba, Coupa, REST, SOAP e SQL.'}
            </p>
          </div>

          <div className="rounded-xl bg-slate-900 border border-slate-800 p-5 space-y-2">
            <h3 className="font-semibold text-slate-200 text-base">
              {language === 'en' ? 'Integration Quality & Operations' : 'Qualidade de Integração e Operações'}
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              {language === 'en'
                ? 'High-volume error analysis, migration QA for 1,000+ integrations, incident investigation and technical documentation.'
                : 'Análise de erros em alto volume, QA de migração de +1.000 integrações, solução de incidentes e documentação.'}
            </p>
          </div>
        </div>
      </section>

      {/* Selected Evidence */}
      <section className="space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <Award className="w-5 h-5 text-emerald-400" />
            <span>{language === 'en' ? 'Verified Evidence' : 'Evidências Verificadas'}</span>
          </h2>
          <Link to="/skills" className="text-xs text-blue-400 hover:underline flex items-center gap-1 font-medium">
            <span>{language === 'en' ? 'View all skills & evidence' : 'Ver todas habilidades e evidências'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {selectedEvidence.map((evi) => (
            <div key={evi.id} className="rounded-xl bg-slate-900 border border-slate-800 p-5 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-bold text-slate-200 text-base flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{t(evi.title)}</span>
                </h3>
                <Badge variant="emerald">{evi.type.toUpperCase()}</Badge>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">{t(evi.description)}</p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {evi.skillNames.map((s) => (
                  <Badge key={s} variant="slate" size="sm">
                    {s}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Projects */}
      <section className="space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <FolderGit2 className="w-5 h-5 text-blue-400" />
            <span>{language === 'en' ? 'Featured Projects & Case Studies' : 'Projetos em Destaque & Casos'}</span>
          </h2>
          <Link to="/projects" className="text-xs text-blue-400 hover:underline flex items-center gap-1 font-medium">
            <span>{language === 'en' ? 'Browse all projects' : 'Ver todos projetos'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredProjects.map((project) => (
            <div key={project.id} className="rounded-xl bg-slate-900 border border-slate-800 p-5 flex flex-col justify-between gap-4 hover:border-slate-700 transition-colors">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant={project.visibility === 'public' ? 'emerald' : 'blue'}>
                    {project.visibility === 'public'
                      ? 'OPEN SOURCE'
                      : project.visibility === 'case_study'
                      ? 'CASE STUDY'
                      : 'PRIVATE'}
                  </Badge>
                </div>
                <h3 className="font-bold text-slate-200 text-base leading-snug">{t(project.title)}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{t(project.shortDescription)}</p>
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
                    className="inline-flex items-center gap-1 text-xs text-blue-400 hover:underline font-medium"
                  >
                    <span>{language === 'en' ? 'View Repository' : 'Ver Repositório'}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Short Career Timeline */}
      <section className="space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-blue-400" />
            <span>{language === 'en' ? 'Career Experience Summary' : 'Resumo da Trajetória'}</span>
          </h2>
          <Link to="/experience" className="text-xs text-blue-400 hover:underline flex items-center gap-1 font-medium">
            <span>{language === 'en' ? 'Full experience details' : 'Detalhes completos'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="space-y-3">
          {profile.experiences.map((exp) => (
            <div key={exp.id} className="rounded-xl bg-slate-900 border border-slate-800 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-slate-200 text-base">{t(exp.role)}</h3>
                  {exp.isCurrent && <Badge variant="emerald">{language === 'en' ? 'Current' : 'Atual'}</Badge>}
                </div>
                <p className="text-sm text-blue-400 font-medium">{exp.company}</p>
                <p className="text-xs text-slate-400">{t(exp.summary)}</p>
              </div>
              <div className="text-xs font-mono text-slate-400 shrink-0">
                {t(exp.period)}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Selected Courses */}
      <section className="space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-blue-400" />
            <span>{language === 'en' ? 'Selected Certifications' : 'Certificações Selecionadas'}</span>
          </h2>
          <Link to="/courses" className="text-xs text-blue-400 hover:underline flex items-center gap-1 font-medium">
            <span>{language === 'en' ? 'View all courses' : 'Ver todos cursos'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {featuredCourses.map((crs) => (
            <div key={crs.id} className="rounded-xl bg-slate-900 border border-slate-800 p-4 space-y-2">
              <span className="text-[11px] font-mono text-blue-400 font-semibold">{crs.issuer}</span>
              <h3 className="font-semibold text-slate-200 text-sm">{t(crs.name)}</h3>
              <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">{t(crs.description)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Call to Action */}
      <section className="rounded-2xl bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 border border-slate-700 p-8 text-center space-y-4">
        <h2 className="text-2xl font-bold text-slate-100">
          {language === 'en' ? 'Get in Touch' : 'Entre em Contato'}
        </h2>
        <p className="text-slate-300 text-sm max-w-xl mx-auto">
          {language === 'en'
            ? 'Interested in process automation, systems integration, or applied AI engineering?'
            : 'Interessado em automação de processos, integração de sistemas ou IA aplicada?'}
        </p>
        <div className="pt-2">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-colors shadow-lg"
          >
            <Mail className="w-4 h-4" />
            <span>{language === 'en' ? 'Contact Details' : 'Detalhes de Contato'}</span>
          </Link>
        </div>
      </section>

    </div>
  );
};
