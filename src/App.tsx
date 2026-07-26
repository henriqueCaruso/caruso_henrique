import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './lib/languageContext';
import { getStoredProfile, saveStoredProfile, resetStoredProfile } from './lib/profileStorage';
import { ProfileData } from './types/profile';

import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';

import { Home } from './pages/Home';
import { About } from './pages/About';
import { ExperiencePage } from './pages/ExperiencePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { CoursesPage } from './pages/CoursesPage';
import { SkillsPage } from './pages/SkillsPage';
import { ResumePage } from './pages/ResumePage';
import { ContactPage } from './pages/ContactPage';
import { StudioPage } from './pages/StudioPage';

export default function App() {
  const [profile, setProfile] = useState<ProfileData>(() => getStoredProfile());

  const handleUpdateProfile = (updated: ProfileData) => {
    setProfile(updated);
    saveStoredProfile(updated);
  };

  const handleResetProfile = () => {
    const reset = resetStoredProfile();
    setProfile(reset);
  };

  return (
    <LanguageProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-slate-950 text-slate-100 font-sans flex flex-col justify-between selection:bg-blue-600 selection:text-white">
          <Navbar />

          <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
            <Routes>
              <Route path="/" element={<Home profile={profile} />} />
              <Route path="/about" element={<About profile={profile} />} />
              <Route path="/experience" element={<ExperiencePage profile={profile} />} />
              <Route path="/projects" element={<ProjectsPage profile={profile} />} />
              <Route path="/courses" element={<CoursesPage profile={profile} />} />
              <Route path="/skills" element={<SkillsPage profile={profile} />} />
              <Route path="/resume" element={<ResumePage profile={profile} />} />
              <Route path="/contact" element={<ContactPage profile={profile} />} />
              <Route
                path="/studio"
                element={
                  <StudioPage
                    profile={profile}
                    onUpdateProfile={handleUpdateProfile}
                    onResetProfile={handleResetProfile}
                  />
                }
              />
            </Routes>
          </main>

          <Footer />
        </div>
      </BrowserRouter>
    </LanguageProvider>
  );
}
