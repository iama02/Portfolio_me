/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import MarqueeSection from './components/MarqueeSection';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import ProjectsSection from './components/ProjectsSection';
import AchievementsSection from './components/AchievementsSection';
import ContactSection from './components/ContactSection';
import DevSpecsModal from './components/DevSpecsModal';

export default function App() {
  const [isDevSpecsOpen, setIsDevSpecsOpen] = useState(false);
  const [isSudoActive, setIsSudoActive] = useState(false);

  // Global keydown listener for the backtick (`) key easter egg
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if (e.key === '`') {
        e.preventDefault();
        setIsDevSpecsOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, []);

  return (
    <main className={`w-full bg-[#0C0C0C] font-sans selection:bg-[#BBCCD7] selection:text-[#0C0C0C] overflow-x-clip transition-all duration-1000 ${
      isSudoActive ? 'ring-4 ring-purple-600/30' : ''
    }`}>
      {isSudoActive && (
        <div className="fixed top-0 left-0 w-full h-1.5 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 animate-pulse z-40" />
      )}
      <Navbar />
      <HeroSection />
      <MarqueeSection />
      <AboutSection />
      <ServicesSection />
      <ProjectsSection />
      <AchievementsSection />
      <ContactSection onOpenSpecs={() => setIsDevSpecsOpen(true)} />
      
      <DevSpecsModal 
        isOpen={isDevSpecsOpen} 
        onClose={() => setIsDevSpecsOpen(false)} 
        onSudoMode={(active) => setIsSudoActive(active)}
      />
    </main>
  );
}

