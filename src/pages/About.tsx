import React from 'react';
import { Link } from 'react-router-dom';
import { ProfileData } from '../types/profile';
import { useLanguage } from '../lib/languageContext';
import { Badge } from '../components/Badge';
import { User, MapPin, Target, ShieldCheck, Mail, Cpu, CheckCircle } from 'lucide-react';

interface AboutProps {
  profile: ProfileData;
}

export const About: React.FC<AboutProps> = ({ profile }) => {
  const { language, t, tList } = useLanguage();

  return (
    <div className="max-w-3xl mx-auto space-y-10 py-8">
      
      {/* Header */}
      <div className="space-y-3 border-b border-slate-800 pb-6">
        <h1 className="text-3xl font-extrabold text-slate-100 flex items-center gap-3">
          <User className="w-7 h-7 text-slate-300" />
          <span>{language === 'en' ? 'About Henrique Caruso' : 'Sobre Henrique Caruso'}</span>
        </h1>
        <p className="text-lg text-slate-300 font-medium">{t(profile.headline)}</p>
      </div>

      {/* Location & Roles */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-lg bg-slate-900/60 border border-slate-800 p-5 space-y-2">
          <div className="flex items-center gap-2 text-slate-300 font-semibold text-sm">
            <MapPin className="w-4 h-4 text-slate-400" />
            <span>{language === 'en' ? 'Location' : 'Localização'}</span>
          </div>
          <p className="text-slate-300 text-sm">{t(profile.contact.location)}</p>
        </div>

        <div className="rounded-lg bg-slate-900/60 border border-slate-800 p-5 space-y-2">
          <div className="flex items-center gap-2 text-slate-300 font-semibold text-sm">
            <Target className="w-4 h-4 text-slate-400" />
            <span>{language === 'en' ? 'Target Roles' : 'Cargos Alvo'}</span>
          </div>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {tList(profile.targetRoles).map((role) => (
              <Badge key={role} variant="slate" size="sm">
                {role}
              </Badge>
            ))}
          </div>
        </div>
      </div>

      {/* Professional Summary */}
      <div className="rounded-lg bg-slate-900/60 border border-slate-800 p-6 sm:p-8 space-y-4">
        <h2 className="text-lg font-bold text-slate-100 border-b border-slate-800/80 pb-3 flex items-center gap-2">
          <Cpu className="w-4 h-4 text-slate-400" />
          <span>{language === 'en' ? 'Professional Summary' : 'Resumo Profissional'}</span>
        </h2>
        <p className="text-slate-300 leading-relaxed text-sm sm:text-base whitespace-pre-line">
          {t(profile.summary)}
        </p>
      </div>

      {/* Engineering Philosophy */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2 border-b border-slate-800/80 pb-3">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>{language === 'en' ? 'Engineering Philosophy' : 'Princípios de Engenharia'}</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-lg bg-slate-900/50 border border-slate-800 p-5 space-y-2">
            <h3 className="font-semibold text-slate-200 text-sm flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-400" />
              <span>{language === 'en' ? 'Evidence-Based Claims' : 'Baseado em Evidências'}</span>
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              {language === 'en'
                ? 'Every skill and experience is directly grounded in real enterprise deployments, cloud integrations, and verifiable code.'
                : 'Cada habilidade e experiência é baseada diretamente em implantações corporativas reais, integrações e código verificado.'}
            </p>
          </div>

          <div className="rounded-lg bg-slate-900/50 border border-slate-800 p-5 space-y-2">
            <h3 className="font-semibold text-slate-200 text-sm flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-400" />
              <span>{language === 'en' ? 'Grounded Quality' : 'Qualidade em Produção'}</span>
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              {language === 'en'
                ? 'Focused on production stability, error queue monitoring, root-cause resolution, and sustainable enterprise integration.'
                : 'Foco na estabilidade de produção, monitoramento de filas de erro, resolução de causa raiz e integrações sustentáveis.'}
            </p>
          </div>
        </div>
      </div>

      {/* Contact CTA */}
      <div className="flex justify-center pt-2">
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-slate-100 hover:bg-white text-slate-900 font-semibold text-sm transition-colors"
        >
          <Mail className="w-4 h-4 text-slate-900" />
          <span>{language === 'en' ? 'Contact' : 'Entre em Contato'}</span>
        </Link>
      </div>

    </div>
  );
};
