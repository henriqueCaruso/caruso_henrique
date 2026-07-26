import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../lib/languageContext';
import { Globe, Menu, X, FileText, Sliders, Briefcase, FolderGit2, GraduationCap, Award, User, PhoneCall, Sparkles } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { language, toggleLanguage } = useLanguage();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isStudio = location.pathname.startsWith('/studio');
  const isResume = location.pathname.startsWith('/resume');

  const navLinks = [
    { path: '/', label: { en: 'Home', pt: 'Início' }, icon: User },
    { path: '/about', label: { en: 'About', pt: 'Sobre' }, icon: User },
    { path: '/experience', label: { en: 'Experience', pt: 'Experiência' }, icon: Briefcase },
    { path: '/projects', label: { en: 'Projects', pt: 'Projetos' }, icon: FolderGit2 },
    { path: '/courses', label: { en: 'Courses', pt: 'Cursos & Certificações' }, icon: GraduationCap },
    { path: '/skills', label: { en: 'Skills & Evidence', pt: 'Habilidades & Evidências' }, icon: Award },
    { path: '/contact', label: { en: 'Contact', pt: 'Contato' }, icon: PhoneCall },
  ];

  return (
    <header className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur-sm border-b border-slate-800 text-slate-100 print:hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo / Brand */}
          <Link to="/" className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-md p-1">
            <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold text-sm tracking-tight group-hover:bg-blue-500 transition-colors">
              CE
            </div>
            <div className="flex flex-col">
              <span className="font-semibold text-slate-100 text-sm sm:text-base tracking-tight leading-tight group-hover:text-blue-400 transition-colors">
                Career Evidence
              </span>
              <span className="text-[10px] text-slate-400 tracking-wider uppercase font-mono">
                Open Portfolio & Studio
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1 text-sm font-medium">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-3 py-1.5 rounded-md transition-colors ${
                    isActive
                      ? 'bg-slate-800 text-blue-400 font-semibold border border-slate-700/50'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  {link.label[language]}
                </Link>
              );
            })}
          </nav>

          {/* Action Tools: Resume, Studio & Language Switcher */}
          <div className="hidden sm:flex items-center gap-2">
            
            {/* Resume Button */}
            <Link
              to="/resume"
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border transition-colors ${
                isResume
                  ? 'bg-blue-600 text-white border-blue-500'
                  : 'bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700 hover:text-white'
              }`}
            >
              <FileText className="w-3.5 h-3.5 text-blue-400" />
              <span>{language === 'en' ? 'Resume' : 'Currículo'}</span>
            </Link>

            {/* Local Studio Link */}
            <Link
              to="/studio"
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border transition-colors ${
                isStudio
                  ? 'bg-emerald-600 text-white border-emerald-500'
                  : 'bg-slate-800 text-emerald-400 border-slate-700 hover:bg-emerald-950/60 hover:text-emerald-300'
              }`}
            >
              <Sliders className="w-3.5 h-3.5" />
              <span>Local Studio</span>
            </Link>

            {/* Language Switcher */}
            <button
              onClick={toggleLanguage}
              type="button"
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-mono border border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
              title="Switch Language / Alternar Idioma"
            >
              <Globe className="w-3.5 h-3.5 text-blue-400" />
              <span className="font-bold">{language === 'en' ? 'EN' : 'PT-BR'}</span>
            </button>
          </div>

          {/* Mobile Menu Toggle button */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={toggleLanguage}
              type="button"
              className="px-2 py-1 rounded text-xs font-mono font-bold bg-slate-800 text-slate-200 border border-slate-700"
            >
              {language === 'en' ? 'EN' : 'PT'}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              type="button"
              className="p-2 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 focus:outline-none"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-800 bg-slate-900 px-4 pt-3 pb-6 space-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-3 py-2 rounded-md text-base font-medium ${
                location.pathname === link.path
                  ? 'bg-slate-800 text-blue-400 font-semibold'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              {link.label[language]}
            </Link>
          ))}
          <div className="pt-3 border-t border-slate-800 flex flex-col gap-2">
            <Link
              to="/resume"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 px-4 py-2 rounded-md bg-blue-600 text-white font-medium text-sm"
            >
              <FileText className="w-4 h-4" />
              <span>{language === 'en' ? 'ATS Resume / PDF' : 'Currículo ATS / PDF'}</span>
            </Link>
            <Link
              to="/studio"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 px-4 py-2 rounded-md bg-slate-800 text-emerald-400 border border-slate-700 font-medium text-sm"
            >
              <Sliders className="w-4 h-4" />
              <span>Local Studio</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
