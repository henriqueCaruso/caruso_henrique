import React, { useState } from 'react';
import { ProfileData, ExperienceItem, ProjectItem, CourseItem, EvidenceItem } from '../types/profile';
import { useLanguage } from '../lib/languageContext';
import { PrivacyNotice } from '../components/PrivacyNotice';
import { exportProfileJSON, validateProfileJSON } from '../lib/profileStorage';
import { downloadAIReviewPackage } from '../lib/aiPackageGenerator';
import { Badge } from '../components/Badge';
import {
  Sliders,
  Download,
  Upload,
  RotateCcw,
  Sparkles,
  Plus,
  Trash2,
  Edit2,
  Check,
  AlertTriangle,
  Code,
  Briefcase,
  FolderGit2,
  GraduationCap,
  Award,
  Eye,
  FileText,
  Save,
  HelpCircle
} from 'lucide-react';
import { Link } from 'react-router-dom';

interface StudioPageProps {
  profile: ProfileData;
  onUpdateProfile: (updated: ProfileData) => void;
  onResetProfile: () => void;
}

export const StudioPage: React.FC<StudioPageProps> = ({
  profile,
  onUpdateProfile,
  onResetProfile,
}) => {
  const { language, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<
    'overview' | 'experiences' | 'projects' | 'courses' | 'skills' | 'raw_json'
  >('overview');

  const [importError, setImportError] = useState<string | null>(null);
  const [importSuccess, setImportSuccess] = useState<boolean>(false);
  const [rawJsonText, setRawJsonText] = useState<string>(
    JSON.stringify(profile, null, 2)
  );

  // Experience modal/edit state
  const [editingExp, setEditingExp] = useState<Partial<ExperienceItem> | null>(null);
  // Project edit state
  const [editingProj, setEditingProj] = useState<Partial<ProjectItem> | null>(null);
  // Course edit state
  const [editingCourse, setEditingCourse] = useState<Partial<CourseItem> | null>(null);

  // Sync JSON text when profile changes externally
  React.useEffect(() => {
    setRawJsonText(JSON.stringify(profile, null, 2));
  }, [profile]);

  // Handle JSON file import
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      if (content) {
        const validation = validateProfileJSON(content);
        if (validation.valid && validation.profile) {
          onUpdateProfile(validation.profile);
          setImportError(null);
          setImportSuccess(true);
          setTimeout(() => setImportSuccess(false), 3000);
        } else {
          setImportError(
            validation.errors.join('\n') || 'Failed to import JSON file.'
          );
        }
      }
    };
    reader.readAsText(file);
  };

  // Handle Raw JSON text save
  const handleSaveRawJson = () => {
    const validation = validateProfileJSON(rawJsonText);
    if (validation.valid && validation.profile) {
      onUpdateProfile(validation.profile);
      setImportError(null);
      setImportSuccess(true);
      setTimeout(() => setImportSuccess(false), 3000);
    } else {
      setImportError(validation.errors.join(' | '));
    }
  };

  // Delete handlers
  const handleDeleteExperience = (id: string) => {
    const updated = {
      ...profile,
      experiences: profile.experiences.filter((exp) => exp.id !== id),
    };
    onUpdateProfile(updated);
  };

  const handleDeleteProject = (id: string) => {
    const updated = {
      ...profile,
      projects: profile.projects.filter((p) => p.id !== id),
    };
    onUpdateProfile(updated);
  };

  const handleDeleteCourse = (id: string) => {
    const updated = {
      ...profile,
      courses: profile.courses.filter((c) => c.id !== id),
    };
    onUpdateProfile(updated);
  };

  // Save experience handler
  const handleSaveExperience = () => {
    if (!editingExp || !editingExp.company) return;
    const newExp: ExperienceItem = {
      id: editingExp.id || `exp-${Date.now()}`,
      company: editingExp.company || '',
      role: editingExp.role || { en: 'New Role', pt: 'Novo Cargo' },
      period: editingExp.period || { en: '2024 - Present', pt: '2024 - Atual' },
      location: editingExp.location || { en: 'Remote', pt: 'Remoto' },
      summary: editingExp.summary || { en: '', pt: '' },
      responsibilities: editingExp.responsibilities || { en: [], pt: [] },
      technologies: editingExp.technologies || [],
      isCurrent: editingExp.isCurrent || false,
    };

    const existingIndex = profile.experiences.findIndex((e) => e.id === newExp.id);
    let updatedExps = [...profile.experiences];
    if (existingIndex >= 0) {
      updatedExps[existingIndex] = newExp;
    } else {
      updatedExps.unshift(newExp);
    }

    onUpdateProfile({ ...profile, experiences: updatedExps });
    setEditingExp(null);
  };

  // Save project handler
  const handleSaveProject = () => {
    if (!editingProj || !editingProj.title) return;
    const newProj: ProjectItem = {
      id: editingProj.id || `proj-${Date.now()}`,
      title: editingProj.title || { en: 'New Project', pt: 'Novo Projeto' },
      shortDescription: editingProj.shortDescription || { en: '', pt: '' },
      problem: editingProj.problem || { en: '', pt: '' },
      approach: editingProj.approach || { en: '', pt: '' },
      result: editingProj.result || { en: '', pt: '' },
      technologies: editingProj.technologies || [],
      visibility: editingProj.visibility || 'case_study',
      featured: editingProj.featured || false,
      repositoryUrl: editingProj.repositoryUrl,
      liveUrl: editingProj.liveUrl,
    };

    const existingIdx = profile.projects.findIndex((p) => p.id === newProj.id);
    let updatedProjs = [...profile.projects];
    if (existingIdx >= 0) {
      updatedProjs[existingIdx] = newProj;
    } else {
      updatedProjs.unshift(newProj);
    }

    onUpdateProfile({ ...profile, projects: updatedProjs });
    setEditingProj(null);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 py-8">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div className="space-y-1">
          <h1 className="text-3xl font-extrabold text-slate-100 flex items-center gap-3">
            <Sliders className="w-8 h-8 text-emerald-400" />
            <span>Local Studio</span>
          </h1>
          <p className="text-slate-400 text-sm">
            {language === 'en'
              ? 'Local-first browser workspace for editing profile data, JSON imports, and AI review package generation.'
              : 'Workspace local no navegador para edição de perfil, importação JSON e geração do pacote de IA.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            to="/resume"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs transition-colors"
          >
            <FileText className="w-4 h-4" />
            <span>{language === 'en' ? 'View ATS Resume' : 'Ver Currículo ATS'}</span>
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs border border-slate-700 transition-colors"
          >
            <Eye className="w-4 h-4 text-emerald-400" />
            <span>{language === 'en' ? 'Preview Portfolio' : 'Pré-visualizar Portfólio'}</span>
          </Link>
        </div>
      </div>

      {/* Privacy Notice Banner */}
      <PrivacyNotice />

      {/* Status Banners */}
      {importSuccess && (
        <div className="rounded-xl bg-emerald-950/80 border border-emerald-700 p-4 text-emerald-200 text-xs flex items-center gap-2">
          <Check className="w-4 h-4 text-emerald-400" />
          <span>
            {language === 'en'
              ? 'Profile data successfully updated in local browser storage!'
              : 'Dados do perfil atualizados com sucesso no armazenamento local!'}
          </span>
        </div>
      )}

      {importError && (
        <div className="rounded-xl bg-rose-950/80 border border-rose-700 p-4 text-rose-200 text-xs space-y-1">
          <div className="flex items-center gap-2 font-bold text-rose-300">
            <AlertTriangle className="w-4 h-4 text-rose-400" />
            <span>Validation / Import Error</span>
          </div>
          <p className="font-mono text-[11px] whitespace-pre-wrap">{importError}</p>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex flex-wrap items-center gap-1 border-b border-slate-800 pb-2">
        {[
          { id: 'overview', label: language === 'en' ? 'Overview & Tools' : 'Visão Geral & Ferramentas', icon: Sliders },
          { id: 'experiences', label: language === 'en' ? 'Experiences' : 'Experiências', icon: Briefcase },
          { id: 'projects', label: language === 'en' ? 'Projects' : 'Projetos', icon: FolderGit2 },
          { id: 'courses', label: language === 'en' ? 'Courses' : 'Cursos', icon: GraduationCap },
          { id: 'raw_json', label: 'Raw JSON Editor', icon: Code },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-colors ${
                isActive
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: OVERVIEW & AI REVIEW PACKAGE */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          
          {/* AI Review Package Section */}
          <div className="rounded-2xl bg-gradient-to-r from-slate-900 via-blue-950/40 to-slate-900 border border-blue-800/60 p-6 space-y-4">
            <div className="flex items-center justify-between gap-4">
              <div className="space-y-1">
                <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-blue-400" />
                  <span>{language === 'en' ? 'Export AI Review Package (Free AI Assistant Prompt)' : 'Exportar Pacote de Revisão por IA'}</span>
                </h2>
                <p className="text-xs text-slate-300 leading-relaxed max-w-3xl">
                  {language === 'en'
                    ? 'Generates a structured Markdown (.md) file containing your current profile facts, strict instructions against inventing data, and the target JSON schema. Paste it into ChatGPT, Claude, or Gemini for a free profile review, then import the returned JSON back into Local Studio.'
                    : 'Gera um arquivo Markdown (.md) com seus fatos profissionais, instruções rígidas para não inventar dados e o esquema JSON. Cole no ChatGPT, Claude ou Gemini para revisão gratuita e reimporte o JSON.'}
                </p>
              </div>

              <button
                onClick={() => downloadAIReviewPackage(profile)}
                type="button"
                className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs shadow-lg transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>{language === 'en' ? 'Download .md AI Package' : 'Baixar Pacote .md'}</span>
              </button>
            </div>
          </div>

          {/* Import / Export & Reset Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Export JSON */}
            <div className="rounded-xl bg-slate-900 border border-slate-800 p-5 space-y-3 flex flex-col justify-between">
              <div className="space-y-2">
                <h3 className="font-bold text-slate-200 text-sm flex items-center gap-2">
                  <Download className="w-4 h-4 text-emerald-400" />
                  <span>Export Profile JSON</span>
                </h3>
                <p className="text-xs text-slate-400">
                  {language === 'en'
                    ? 'Download your current structured profile as a clean JSON file.'
                    : 'Baixe seu perfil estruturado atual como um arquivo JSON limpo.'}
                </p>
              </div>
              <button
                onClick={() => exportProfileJSON(profile)}
                className="w-full py-2 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs border border-slate-700 transition-colors"
              >
                Download profile.json
              </button>
            </div>

            {/* Import JSON */}
            <div className="rounded-xl bg-slate-900 border border-slate-800 p-5 space-y-3 flex flex-col justify-between">
              <div className="space-y-2">
                <h3 className="font-bold text-slate-200 text-sm flex items-center gap-2">
                  <Upload className="w-4 h-4 text-blue-400" />
                  <span>Import Profile JSON</span>
                </h3>
                <p className="text-xs text-slate-400">
                  {language === 'en'
                    ? 'Upload a revised JSON file. It will be validated before replacing local browser data.'
                    : 'Envie um arquivo JSON revisado. Ele será validado antes de atualizar os dados.'}
                </p>
              </div>
              <label className="w-full py-2 px-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs text-center cursor-pointer transition-colors block">
                <span>Select JSON File</span>
                <input
                  type="file"
                  accept=".json"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
            </div>

            {/* Reset Data */}
            <div className="rounded-xl bg-slate-900 border border-slate-800 p-5 space-y-3 flex flex-col justify-between">
              <div className="space-y-2">
                <h3 className="font-bold text-slate-200 text-sm flex items-center gap-2 text-rose-400">
                  <RotateCcw className="w-4 h-4" />
                  <span>Reset Local Data</span>
                </h3>
                <p className="text-xs text-slate-400">
                  {language === 'en'
                    ? 'Discard local browser modifications and restore the repository default profile.json.'
                    : 'Descarte alterações locais e restaure o profile.json do repositório.'}
                </p>
              </div>
              <button
                onClick={onResetProfile}
                className="w-full py-2 px-3 rounded-lg bg-rose-950/60 hover:bg-rose-900/80 text-rose-200 font-semibold text-xs border border-rose-800/80 transition-colors"
              >
                Reset to Repository Defaults
              </button>
            </div>

          </div>

        </div>
      )}

      {/* TAB 2: EXPERIENCES MANAGER */}
      {activeTab === 'experiences' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h2 className="text-lg font-bold text-slate-100">
              {language === 'en' ? 'Manage Work Experiences' : 'Gerenciar Experiências'}
            </h2>
            <button
              onClick={() => setEditingExp({})}
              type="button"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>{language === 'en' ? 'Add Experience' : 'Adicionar Experiência'}</span>
            </button>
          </div>

          {/* Edit / New Experience Form */}
          {editingExp && (
            <div className="rounded-2xl bg-slate-900 border border-blue-800/80 p-6 space-y-4">
              <h3 className="text-sm font-bold text-blue-400 uppercase font-mono">
                {editingExp.id ? 'Edit Experience' : 'Add New Experience'}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block text-slate-400 mb-1">Company</label>
                  <input
                    type="text"
                    value={editingExp.company || ''}
                    onChange={(e) => setEditingExp({ ...editingExp, company: e.target.value })}
                    className="w-full bg-slate-800 text-slate-100 border border-slate-700 rounded-lg p-2"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">Role (English)</label>
                  <input
                    type="text"
                    value={editingExp.role?.en || ''}
                    onChange={(e) =>
                      setEditingExp({
                        ...editingExp,
                        role: { en: e.target.value, pt: editingExp.role?.pt || e.target.value },
                      })
                    }
                    className="w-full bg-slate-800 text-slate-100 border border-slate-700 rounded-lg p-2"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  onClick={handleSaveExperience}
                  type="button"
                  className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs"
                >
                  Save Experience
                </button>
                <button
                  onClick={() => setEditingExp(null)}
                  type="button"
                  className="px-4 py-2 rounded-lg bg-slate-800 text-slate-300 font-semibold text-xs"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          {/* Experiences List */}
          <div className="space-y-3">
            {profile.experiences.map((exp) => (
              <div
                key={exp.id}
                className="rounded-xl bg-slate-900 border border-slate-800 p-4 flex items-center justify-between gap-4"
              >
                <div>
                  <h3 className="font-bold text-slate-200 text-base">{t(exp.role)}</h3>
                  <p className="text-xs text-blue-400">{exp.company} • {t(exp.period)}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setEditingExp(exp)}
                    className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300"
                    title="Edit"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDeleteExperience(exp.id)}
                    className="p-2 rounded-lg bg-slate-800 hover:bg-rose-900 text-rose-400"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      )}

      {/* TAB 3: PROJECTS MANAGER */}
      {activeTab === 'projects' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h2 className="text-lg font-bold text-slate-100">
              {language === 'en' ? 'Manage Projects' : 'Gerenciar Projetos'}
            </h2>
            <button
              onClick={() => setEditingProj({})}
              type="button"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>{language === 'en' ? 'Add Project' : 'Adicionar Projeto'}</span>
            </button>
          </div>

          {/* New / Edit Project Form */}
          {editingProj && (
            <div className="rounded-2xl bg-slate-900 border border-blue-800/80 p-6 space-y-4">
              <h3 className="text-sm font-bold text-blue-400 uppercase font-mono">
                {editingProj.id ? 'Edit Project' : 'Add New Project'}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block text-slate-400 mb-1">Title (English)</label>
                  <input
                    type="text"
                    value={editingProj.title?.en || ''}
                    onChange={(e) =>
                      setEditingProj({
                        ...editingProj,
                        title: { en: e.target.value, pt: editingProj.title?.pt || e.target.value },
                      })
                    }
                    className="w-full bg-slate-800 text-slate-100 border border-slate-700 rounded-lg p-2"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">Visibility</label>
                  <select
                    value={editingProj.visibility || 'case_study'}
                    onChange={(e) =>
                      setEditingProj({ ...editingProj, visibility: e.target.value as any })
                    }
                    className="w-full bg-slate-800 text-slate-100 border border-slate-700 rounded-lg p-2"
                  >
                    <option value="public">Open Source / Public</option>
                    <option value="case_study">Case Study</option>
                    <option value="private">Private</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  onClick={handleSaveProject}
                  type="button"
                  className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs"
                >
                  Save Project
                </button>
                <button
                  onClick={() => setEditingProj(null)}
                  type="button"
                  className="px-4 py-2 rounded-lg bg-slate-800 text-slate-300 font-semibold text-xs"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          {/* Projects List */}
          <div className="space-y-3">
            {profile.projects.map((proj) => (
              <div
                key={proj.id}
                className="rounded-xl bg-slate-900 border border-slate-800 p-4 flex items-center justify-between gap-4"
              >
                <div>
                  <h3 className="font-bold text-slate-200 text-base">{t(proj.title)}</h3>
                  <p className="text-xs text-slate-400">{t(proj.shortDescription)}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setEditingProj(proj)}
                    className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300"
                    title="Edit"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDeleteProject(proj.id)}
                    className="p-2 rounded-lg bg-slate-800 hover:bg-rose-900 text-rose-400"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      )}

      {/* TAB 4: COURSES MANAGER */}
      {activeTab === 'courses' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h2 className="text-lg font-bold text-slate-100">
              {language === 'en' ? 'Manage Courses & Certifications' : 'Gerenciar Cursos'}
            </h2>
          </div>
          <div className="space-y-3">
            {profile.courses.map((course) => (
              <div key={course.id} className="rounded-xl bg-slate-900 border border-slate-800 p-4 flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-slate-200 text-sm">{t(course.name)}</h3>
                  <p className="text-xs text-blue-400">{course.issuer} • {course.issueDate}</p>
                </div>
                <button
                  onClick={() => handleDeleteCourse(course.id)}
                  className="p-2 rounded-lg bg-slate-800 hover:bg-rose-900 text-rose-400"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: RAW JSON EDITOR */}
      {activeTab === 'raw_json' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
              <Code className="w-5 h-5 text-blue-400" />
              <span>Direct Profile JSON Editor</span>
            </h2>
            <button
              onClick={handleSaveRawJson}
              type="button"
              className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs shadow-md transition-colors"
            >
              <Save className="w-4 h-4" />
              <span>Validate & Save Profile</span>
            </button>
          </div>

          <p className="text-xs text-slate-400">
            {language === 'en'
              ? 'Directly edit the JSON code of your profile. Clicking "Validate & Save Profile" updates local storage if the schema is valid.'
              : 'Edite diretamente o código JSON do seu perfil. Salvar atualizará os dados locais se o esquema for válido.'}
          </p>

          <textarea
            value={rawJsonText}
            onChange={(e) => setRawJsonText(e.target.value)}
            rows={20}
            className="w-full bg-slate-950 text-emerald-400 font-mono text-xs border border-slate-800 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      )}

    </div>
  );
};
