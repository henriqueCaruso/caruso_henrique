import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../lib/languageContext';
import { Github, Shield, Sparkles, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  const { language } = useLanguage();

  return (
    <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 text-xs py-8 px-4 sm:px-6 lg:px-8 print:hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        
        <div className="flex items-center gap-3">
          <span className="font-semibold text-slate-200 text-sm">Career Evidence</span>
          <span className="text-slate-600">|</span>
          <span>
            {language === 'en'
              ? 'Open Portfolio & Resume Studio'
              : 'Estúdio Aberto de Portfólio & Currículo'}
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 text-slate-400">
          <Link to="/studio" className="hover:text-emerald-400 transition-colors flex items-center gap-1">
            <Shield className="w-3.5 h-3.5 text-emerald-400" />
            <span>Local Studio</span>
          </Link>
          <Link to="/resume" className="hover:text-slate-200 transition-colors">
            {language === 'en' ? 'ATS Resume' : 'Currículo ATS'}
          </Link>
          <a
            href="https://github.com/henriquecaruso-placeholder/career-evidence"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors flex items-center gap-1"
          >
            <Github className="w-3.5 h-3.5" />
            <span>GitHub Repository</span>
          </a>
        </div>

        <div className="text-slate-500 text-[11px] text-center md:text-right">
          <p>© {new Date().getFullYear()} Henrique Caruso. {language === 'en' ? 'Local-first & MIT Licensed' : 'Local-first e Licença MIT'}</p>
        </div>

      </div>
    </footer>
  );
};
