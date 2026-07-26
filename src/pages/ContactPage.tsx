import React, { useState } from 'react';
import { ProfileData } from '../types/profile';
import { useLanguage } from '../lib/languageContext';
import { Mail, MapPin, Github, Linkedin, Copy, Check, Info } from 'lucide-react';

interface ContactPageProps {
  profile: ProfileData;
}

export const ContactPage: React.FC<ContactPageProps> = ({ profile }) => {
  const { language, t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 py-8">
      
      {/* Header */}
      <div className="space-y-3 border-b border-slate-800 pb-6">
        <h1 className="text-3xl font-extrabold text-slate-100 flex items-center gap-3">
          <Mail className="w-7 h-7 text-slate-300" />
          <span>{language === 'en' ? "Let's Connect" : 'Entre em Contato'}</span>
        </h1>
        <p className="text-slate-400 text-sm max-w-xl">
          {language === 'en'
            ? 'Open to conversations regarding artificial intelligence analysis, process automation, or enterprise systems integration.'
            : 'Aberto a conversas sobre análise de inteligência artificial, automação de processos ou integração de sistemas corporativos.'}
        </p>
      </div>

      {/* Notice about Placeholders */}
      {profile.contact.isPlaceholderNote && (
        <div className="rounded-lg bg-slate-900/80 border border-slate-800 p-4 text-xs text-slate-300 flex items-start gap-3">
          <Info className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <strong>{language === 'en' ? 'Note:' : 'Nota:'}</strong>{' '}
            {profile.contact.isPlaceholderNote}
          </p>
        </div>
      )}

      {/* Main Contact Container */}
      <div className="rounded-lg bg-slate-900/60 border border-slate-800 p-6 sm:p-8 space-y-6">
        
        {/* Email Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded bg-slate-950/80 border border-slate-800">
          <div className="space-y-1">
            <span className="text-xs uppercase font-mono font-semibold text-slate-400 flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-slate-400" />
              <span>Email</span>
            </span>
            <p className="text-base font-mono font-semibold text-slate-100">{profile.contact.email}</p>
          </div>
          <button
            onClick={handleCopyEmail}
            type="button"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs border border-slate-700 transition-colors self-start sm:self-center"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-slate-400" />}
            <span>{copied ? (language === 'en' ? 'Copied' : 'Copiado') : (language === 'en' ? 'Copy Email' : 'Copiar E-mail')}</span>
          </button>
        </div>

        {/* Location Row */}
        <div className="p-4 rounded bg-slate-950/80 border border-slate-800 space-y-1">
          <span className="text-xs uppercase font-mono font-semibold text-slate-400 flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-slate-400" />
            <span>{language === 'en' ? 'Location' : 'Localização'}</span>
          </span>
          <p className="text-sm font-semibold text-slate-200">{t(profile.contact.location)}</p>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          
          <a
            href={profile.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 rounded bg-slate-950/80 border border-slate-800 hover:border-slate-700 transition-colors flex items-center justify-between group"
          >
            <div className="flex items-center gap-3">
              <Github className="w-5 h-5 text-slate-300 group-hover:text-white transition-colors" />
              <div>
                <p className="text-sm font-semibold text-slate-200">GitHub Profile</p>
                <p className="text-xs text-slate-400 font-mono">henriquecaruso-placeholder</p>
              </div>
            </div>
          </a>

          <a
            href={profile.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 rounded bg-slate-950/80 border border-slate-800 hover:border-slate-700 transition-colors flex items-center justify-between group"
          >
            <div className="flex items-center gap-3">
              <Linkedin className="w-5 h-5 text-slate-300 group-hover:text-white transition-colors" />
              <div>
                <p className="text-sm font-semibold text-slate-200">LinkedIn Profile</p>
                <p className="text-xs text-slate-400 font-mono">henrique-caruso-placeholder</p>
              </div>
            </div>
          </a>

        </div>

      </div>

    </div>
  );
};
