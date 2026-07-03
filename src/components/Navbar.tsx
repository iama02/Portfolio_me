import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/src/lib/utils';
import { Sun, Moon, Menu, X } from 'lucide-react';
import FadeIn from './FadeIn';

const NAV_LINKS = [
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Achievements', href: '#achievements' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') || 'dark';
    }
    return 'dark';
  });

  useEffect(() => {
    if (theme === 'light') {
      document.documentElement.classList.add('light');
    } else {
      document.documentElement.classList.remove('light');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Active section detection
      const sections = NAV_LINKS.map(link => link.href.substring(1));
      let current = '';
      
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 150) {
            current = section;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
      className={cn(
        "fixed top-0 left-0 w-full z-[100] transition-all duration-500 px-6 md:px-12 py-4 md:py-6",
        scrolled ? "backdrop-blur-xl bg-[#0C0C0C]/60 border-b border-white/5 py-3 md:py-4" : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <a href="#home" className="group relative">
          <div className="text-xl md:text-2xl font-black tracking-tighter uppercase text-[#D7E2EA] bg-gradient-to-b from-white to-gray-400 bg-clip-text text-transparent">
            Akshaya
          </div>
          <div className="absolute -bottom-1 left-0 w-0 h-[2px] bg-blue-500 transition-all duration-300 group-hover:w-full" />
        </a>

        <div className="flex gap-x-3 sm:gap-x-6 md:gap-x-10 lg:gap-x-12 items-center">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href.substring(1);
            return (
              <a
                key={link.name}
                href={link.href}
                className={cn(
                  "text-[0.65rem] md:text-xs lg:text-[0.85rem] font-medium uppercase tracking-[0.2em] transition-all duration-300 whitespace-nowrap relative hidden sm:inline-block",
                  isActive ? "text-white opacity-100" : "text-[#D7E2EA] opacity-40 hover:opacity-100 hover:text-white"
                )}
              >
                {link.name}
                {isActive && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute -bottom-2 left-0 w-full h-[2px] bg-blue-500"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
          
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full border border-white/10 hover:border-white/40 hover:bg-white/5 text-[#D7E2EA] hover:text-white transition-all duration-300 flex items-center justify-center shrink-0 cursor-pointer"
            aria-label="Toggle visual theme"
            title={theme === 'dark' ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={theme}
                initial={{ y: -10, opacity: 0, rotate: -45 }}
                animate={{ y: 0, opacity: 1, rotate: 0 }}
                exit={{ y: 10, opacity: 0, rotate: 45 }}
                transition={{ duration: 0.2 }}
              >
                {theme === 'dark' ? (
                  <Sun className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-yellow-400" />
                ) : (
                  <Moon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-500" />
                )}
              </motion.div>
            </AnimatePresence>
          </button>

          <a
            href="/MyResume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[0.65rem] md:text-xs lg:text-[0.85rem] font-semibold uppercase tracking-[0.2em] px-3.5 py-1.5 rounded-full border border-white/20 hover:border-white/85 hover:bg-white/5 text-white transition-all duration-300 whitespace-nowrap ml-1 sm:ml-2 hidden sm:inline-block"
          >
            Resume
          </a>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 sm:hidden rounded-full border border-white/10 hover:border-white/40 hover:bg-white/5 text-[#D7E2EA] hover:text-white transition-all duration-300 flex items-center justify-center cursor-pointer ml-1"
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="absolute top-full left-0 w-full bg-[#0C0C0C]/95 backdrop-blur-2xl border-b border-white/10 overflow-hidden sm:hidden mobile-menu-dropdown"
          >
            <div className="flex flex-col p-6 gap-y-4">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.href.substring(1);
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      "text-xs font-semibold uppercase tracking-[0.25em] transition-all duration-300 py-2 block",
                      isActive ? "text-blue-400 opacity-100" : "text-[#D7E2EA] opacity-60 hover:opacity-100 hover:text-white"
                    )}
                  >
                    {link.name}
                  </a>
                );
              })}
              
              <a
                href="/MyResume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="text-xs font-bold uppercase tracking-[0.25em] px-4 py-2.5 rounded-full border border-white/20 hover:border-white/85 hover:bg-white/5 text-white transition-all duration-300 text-center block mt-2"
              >
                Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
