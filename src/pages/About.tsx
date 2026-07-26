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
    <div className="max-w-4xl mx-auto space-y-10 py-8">
      
      {/* Header */}
      <div className="space-y-3 border-b border-slate-800 pb-6">
        <h1 className="text-3xl font-extrabold text-slate-100 flex items-center gap-3">
          <User className="w-8 h-8 text-blue-400" />
          <span>{language === 'en' ? 'About Henrique Caruso' : 'Sobre Henrique Caruso'}</span>
        </h1>
        <p className="text-lg text-blue-400 font-medium">{t(profile.headline)}</p>
      </div>

      {/* Location & Quick Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-xl bg-slate-900 border border-slate-800 p-5 space-y-2">
          <div className="flex items-center gap-2 text-slate-300 font-semibold text-sm">
            <MapPin className="w-4 h-4 text-emerald-400" />
            <span>{language === 'en' ? 'Location' : 'Localização'}</span>
          </div>
          <p className="text-slate-300 text-sm">{t(profile.contact.location)}</p>
        </div>

        <div className="rounded-xl bg-slate-900 border border-slate-800 p-5 space-y-2">
          <div className="flex items-center gap-2 text-slate-300 font-semibold text-sm">
            <Target className="w-4 h-4 text-blue-400" />
            <span>{language === 'en' ? 'Target Roles' : 'Cargos Alvo'}</span>
          </div>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {tList(profile.targetRoles).map((role) => (
              <Badge key={role} variant="blue" size="sm">
                {role}
              </Badge>
            ))}
          </div>
        </div>
      </div>

      {/* Professional Summary */}
      <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 sm:p-8 space-y-4">
        <h2 className="text-xl font-bold text-slate-100 border-b border-slate-800 pb-3 flex items-center gap-2">
          <Cpu className="w-5 h-5 text-blue-400" />
          <span>{language === 'en' ? 'Professional Summary' : 'Resumo Profissional'}</span>
        </h2>
        <p className="text-slate-300 leading-relaxed text-base whitespace-pre-line">
          {t(profile.summary)}
        </p>
      </div>

      {/* Technical Principles & Engineering Philosophy */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2 border-b border-slate-800 pb-3">
          <ShieldCheck className="w-5 h-5 text-emerald-400" />
          <span>{language === 'en' ? 'Engineering Philosophy & Principles' : 'Princípios de Engenharia'}</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl bg-slate-900 border border-slate-800 p-5 space-y-2">
            <h3 className="font-semibold text-slate-200 text-sm flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-400" />
              <span>{language === 'en' ? 'Evidence-Based Claims' : 'Baseado em Evidências'}</span>
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              {language === 'en'
                ? 'Every skill and experience highlighted is directly grounded in real production systems, integration projects, or verified code.'
                : 'Cada habilidade e experiência destacada é grounded diretamente em sistemas reais de produção, integrações ou código verificado.'}
            </p>
          </div>

          <div className="rounded-xl bg-slate-900 border border-slate-800 p-5 space-y-2">
            <h3 className="font-semibold text-slate-200 text-sm flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-400" />
              <span>{language === 'en' ? 'Zero Synthetic Metrics' : 'Zero Métricas Sintéticas'}</span>
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              {language === 'en'
                ? 'No artificial percentages, fake skill meters, or made-up claims. Focused purely on objective technical achievements.'
                : 'Sem percentuais artificiais, barras de progresso ou alegações inventadas. Foco puramente em realizações técnicas objetivas.'}
            </p>
          </div>

          <div className="rounded-xl bg-slate-900 border border-slate-800 p-5 space-y-2">
            <h3 className="font-semibold text-slate-200 text-sm flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-400" />
              <span>{language === 'en' ? 'Production Reliability' : 'Confiabilidade em Produção'}</span>
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              {language === 'en'
                ? 'Prioritizing clear technical documentation, robust error monitoring, and reusable integrations that stay stable over time.'
                : 'Priorizando documentação clara, monitoramento de erros e integrações reutilizáveis que permanecem estáveis.'}
            </p>
          </div>

          <div className="rounded-xl bg-slate-900 border border-slate-800 p-5 space-y-2">
            <h3 className="font-semibold text-slate-200 text-sm flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-400" />
              <span>{language === 'en' ? 'Open & Local-First' : 'Aberto e Local-First'}</span>
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              {language === 'en'
                ? 'Supporting transparent open-source code and local-first user privacy.'
                : 'Apoiando código aberto transparente e privacidade do usuário local-first.'}
            </p>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="flex justify-center pt-4">
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-colors shadow-lg"
        >
          <Mail className="w-4 h-4" />
          <span>{language === 'en' ? 'Get in Touch' : 'Entre em Contato'}</span>
        </Link>
      </div>

    </div>
  );
};
