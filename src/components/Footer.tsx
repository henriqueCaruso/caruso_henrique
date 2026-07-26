import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../lib/languageContext';
import { Github, Shield, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  const { language } = useLanguage();

  return (
    <footer className="border-t border-slate-800/80 bg-[#080b11] text-slate-400 text-xs py-10 px-4 sm:px-6 lg:px-8 print:hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        <div className="flex flex-col sm:flex-row items-center gap-2 text-slate-400 text-center sm:text-left">
          <span className="font-bold text-slate-200">Henrique Caruso</span>
          <span className="hidden sm:inline text-slate-700">•</span>
          <span>
            {language === 'en'
              ? 'Artificial Intelligence & Systems Integration'
              : 'Inteligência Artificial & Integração de Sistemas'}
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 text-slate-400">
          <Link to="/about" className="hover:text-slate-200 transition-colors">
            {language === 'en' ? 'About' : 'Sobre'}
          </Link>
          <Link to="/resume" className="hover:text-slate-200 transition-colors">
            {language === 'en' ? 'Resume' : 'Currículo'}
          </Link>
          <Link to="/studio" className="hover:text-emerald-400 transition-colors flex items-center gap-1">
            <Shield className="w-3.5 h-3.5 text-emerald-400" />
            <span>Studio</span>
          </Link>
          <a
            href="https://github.com/henriquecaruso-placeholder"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors flex items-center gap-1"
          >
            <Github className="w-3.5 h-3.5" />
            <span>GitHub</span>
          </a>
        </div>

        <div className="text-slate-500 text-[11px] text-center md:text-right">
          <p>© {new Date().getFullYear()} Henrique Caruso • {language === 'en' ? 'Open Portfolio & Studio' : 'Portfólio Aberto & Studio'}</p>
        </div>

      </div>
    </footer>
  );
};
