import React, { useState } from 'react';
import { ProfileData } from '../types/profile';
import { useLanguage } from '../lib/languageContext';
import { Mail, MapPin, Github, Linkedin, Copy, Check, Info, Globe } from 'lucide-react';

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
          <Mail className="w-8 h-8 text-blue-400" />
          <span>{language === 'en' ? 'Contact & Professional Links' : 'Contato & Links Profissionais'}</span>
        </h1>
        <p className="text-slate-400 text-sm">
          {language === 'en'
            ? 'Connect regarding artificial intelligence analysis, process automation, or systems integration projects.'
            : 'Entre em contato para projetos de análise de inteligência artificial, automação ou integração.'}
        </p>
      </div>

      {/* Notice about Placeholders */}
      {profile.contact.isPlaceholderNote && (
        <div className="rounded-xl bg-blue-950/40 border border-blue-800/60 p-4 text-xs text-blue-300 flex items-start gap-3">
          <Info className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <strong>{language === 'en' ? 'Privacy & Open Source Note:' : 'Nota de Privacidade & Código Aberto:'}</strong>{' '}
            {profile.contact.isPlaceholderNote}
          </p>
        </div>
      )}

      {/* Main Contact Card */}
      <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 sm:p-8 space-y-6 shadow-xl">
        
        {/* Email Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-slate-950/60 border border-slate-800">
          <div className="space-y-1">
            <span className="text-xs uppercase font-mono font-semibold text-slate-400 flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-blue-400" />
              <span>Email Address</span>
            </span>
            <p className="text-base font-mono font-semibold text-slate-100">{profile.contact.email}</p>
          </div>
          <button
            onClick={handleCopyEmail}
            type="button"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs transition-colors self-start sm:self-center"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-300" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? (language === 'en' ? 'Copied!' : 'Copiado!') : (language === 'en' ? 'Copy Email' : 'Copiar E-mail')}</span>
          </button>
        </div>

        {/* Location Row */}
        <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 space-y-1">
          <span className="text-xs uppercase font-mono font-semibold text-slate-400 flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-emerald-400" />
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
            className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 hover:border-slate-700 transition-colors flex items-center justify-between group"
          >
            <div className="flex items-center gap-3">
              <Github className="w-5 h-5 text-slate-300 group-hover:text-white transition-colors" />
              <div>
                <p className="text-sm font-semibold text-slate-200">GitHub Profile</p>
                <p className="text-xs text-slate-500 font-mono">Placeholder URL</p>
              </div>
            </div>
          </a>

          <a
            href={profile.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 hover:border-slate-700 transition-colors flex items-center justify-between group"
          >
            <div className="flex items-center gap-3">
              <Linkedin className="w-5 h-5 text-blue-400 group-hover:text-blue-300 transition-colors" />
              <div>
                <p className="text-sm font-semibold text-slate-200">LinkedIn Profile</p>
                <p className="text-xs text-slate-500 font-mono">Placeholder URL</p>
              </div>
            </div>
          </a>

        </div>

      </div>

    </div>
  );
};
