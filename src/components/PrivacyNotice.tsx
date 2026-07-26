import React from 'react';
import { ShieldCheck, Info } from 'lucide-react';
import { useLanguage } from '../lib/languageContext';

export const PrivacyNotice: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const { language } = useLanguage();

  return (
    <div className={`rounded-lg border border-emerald-900/60 bg-emerald-950/30 text-emerald-200 text-xs ${compact ? 'p-3' : 'p-4 sm:p-5'} shadow-sm`}>
      <div className="flex items-start gap-3">
        <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className="font-semibold text-emerald-300 text-xs sm:text-sm">
            {language === 'en' ? 'Local-First Privacy Guaranteed' : 'Privacidade Local-First Garantida'}
          </p>
          <p className="leading-relaxed text-emerald-200/90">
            {language === 'en'
              ? 'Data edited in Local Studio stays in this browser unless you explicitly export it. The public website continues to use the profile committed to the repository.'
              : 'Os dados editados no Local Studio permanecem neste navegador, a menos que você os exporte explicitamente. O site público continua usando o perfil salvo no repositório.'}
          </p>
        </div>
      </div>
    </div>
  );
};
