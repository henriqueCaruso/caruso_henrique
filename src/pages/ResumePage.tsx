import React, { useRef } from 'react';
import { ProfileData } from '../types/profile';
import { useLanguage } from '../lib/languageContext';
import { Printer, Globe, ArrowLeft, Mail, MapPin, Github, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';

interface ResumePageProps {
  profile: ProfileData;
}

export const ResumePage: React.FC<ResumePageProps> = ({ profile }) => {
  const { language, setLanguage, t, tList } = useLanguage();

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-4xl mx-auto py-6 space-y-6">
      
      {/* Resume Toolbar (Hidden when printing) */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-900 border border-slate-800 rounded-xl p-4 text-xs print:hidden">
        
        <div className="flex items-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{language === 'en' ? 'Back to Portfolio' : 'Voltar ao Portfólio'}</span>
          </Link>
          <span className="text-slate-500">|</span>
          <span className="text-slate-300 font-medium">
            {language === 'en' ? 'ATS-Friendly Printable Resume' : 'Currículo Imprimível ATS'}
          </span>
        </div>

        <div className="flex items-center gap-3">
          
          {/* Language toggle for resume */}
          <div className="flex items-center bg-slate-800 rounded-lg p-0.5 border border-slate-700">
            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={`px-3 py-1 rounded text-xs font-mono font-bold transition-colors ${
                language === 'en' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLanguage('pt')}
              className={`px-3 py-1 rounded text-xs font-mono font-bold transition-colors ${
                language === 'pt' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              PT-BR
            </button>
          </div>

          {/* Print / Save as PDF Button */}
          <button
            onClick={handlePrint}
            type="button"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs shadow-md transition-colors"
          >
            <Printer className="w-4 h-4" />
            <span>{language === 'en' ? 'Print / Save as PDF' : 'Imprimir / Salvar PDF'}</span>
          </button>

        </div>

      </div>

      {/* Printable Single-Column ATS Resume Document */}
      <article
        className="bg-white text-slate-900 p-8 sm:p-12 rounded-xl shadow-2xl space-y-6 text-sm font-sans leading-relaxed border border-slate-200 print:shadow-none print:p-0 print:border-0 print:rounded-none"
        id="resume-document"
      >
        
        {/* Contact & Name Header */}
        <header className="border-b-2 border-slate-900 pb-4 space-y-2">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 uppercase">
            {profile.name}
          </h1>
          <p className="text-base font-bold text-slate-800 tracking-wide">
            {t(profile.headline)}
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-700 font-mono pt-1">
            <span>{t(profile.contact.location)}</span>
            <span>•</span>
            <span>{profile.contact.email}</span>
            <span>•</span>
            <a href={profile.contact.github} className="hover:underline">
              GitHub
            </a>
            <span>•</span>
            <a href={profile.contact.linkedin} className="hover:underline">
              LinkedIn
            </a>
          </div>
        </header>

        {/* Professional Summary */}
        <section className="space-y-2">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 font-mono">
            {language === 'en' ? 'Professional Summary' : 'Resumo Profissional'}
          </h2>
          <p className="text-xs text-slate-800 leading-relaxed">
            {t(profile.summary)}
          </p>
        </section>

        {/* Core Competencies & Skills */}
        <section className="space-y-2">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 font-mono">
            {language === 'en' ? 'Core Technical Skills' : 'Habilidades Técnicas'}
          </h2>
          <p className="text-xs text-slate-800 font-mono leading-relaxed">
            {profile.skillsList.join(' • ')}
          </p>
        </section>

        {/* Professional Experience */}
        <section className="space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 font-mono">
            {language === 'en' ? 'Professional Experience' : 'Experiência Profissional'}
          </h2>

          <div className="space-y-5">
            {profile.experiences.map((exp) => (
              <div key={exp.id} className="space-y-1.5">
                <div className="flex flex-wrap items-baseline justify-between font-bold text-xs text-slate-900">
                  <span className="text-sm font-bold text-slate-900">
                    {t(exp.role)} — <span className="font-semibold text-slate-800">{exp.company}</span>
                  </span>
                  <span className="font-mono text-slate-700 text-[11px]">{t(exp.period)}</span>
                </div>

                <p className="text-xs italic text-slate-700">{t(exp.summary)}</p>

                <ul className="list-disc list-inside text-xs text-slate-800 space-y-1 pl-1">
                  {tList(exp.responsibilities).map((resp, i) => (
                    <li key={i} className="leading-snug">
                      {resp}
                    </li>
                  ))}
                </ul>

                <p className="text-[11px] text-slate-700 font-mono pt-1">
                  <strong>{language === 'en' ? 'Technologies:' : 'Tecnologias:'}</strong>{' '}
                  {exp.technologies.join(', ')}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Projects / Case Studies */}
        <section className="space-y-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 font-mono">
            {language === 'en' ? 'Key Projects & Case Studies' : 'Principais Projetos e Casos'}
          </h2>

          <div className="space-y-3">
            {profile.projects.map((proj) => (
              <div key={proj.id} className="space-y-1 text-xs">
                <div className="flex justify-between font-bold text-slate-900">
                  <span>{t(proj.title)}</span>
                  <span className="font-mono text-[11px] text-slate-700">[{proj.visibility.toUpperCase()}]</span>
                </div>
                <p className="text-slate-800">{t(proj.shortDescription)}</p>
                <p className="text-[11px] text-slate-700 font-mono">
                  <strong>Tech:</strong> {proj.technologies.join(', ')}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Education & Certifications */}
        <section className="space-y-2">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 font-mono">
            {language === 'en' ? 'Certifications & Training' : 'Certificações e Formação'}
          </h2>

          <div className="space-y-1.5 text-xs text-slate-800">
            {profile.courses.map((c) => (
              <div key={c.id} className="flex justify-between">
                <span>
                  <strong>{t(c.name)}</strong> — {c.issuer}
                </span>
                <span className="font-mono text-[11px] text-slate-700">{c.issueDate}</span>
              </div>
            ))}
          </div>
        </section>

      </article>

    </div>
  );
};
