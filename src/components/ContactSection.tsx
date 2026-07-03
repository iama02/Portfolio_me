import FadeIn from './FadeIn';
import ContactButton from './ContactButton';
import { Github, Linkedin, Mail } from 'lucide-react';

const XIcon = ({ size = 24, className = "" }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className={className}
  >
    <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932 6.064-6.932zm-1.292 19.484h2.039L6.486 3.24H4.298l13.311 17.397z"/>
  </svg>
);

interface ContactSectionProps {
  onOpenSpecs?: () => void;
}

export default function ContactSection({ onOpenSpecs }: ContactSectionProps) {
  const socialLinks = [
    { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/akshaya-t-53a18231a/" },
    { icon: Github, label: "GitHub", href: "https://github.com/iama02" },
    { icon: XIcon, label: "X / Twitter", href: "https://x.com/AkshayaThatiko1" },
    { icon: Mail, label: "Email", href: "mailto:akshayathatikonda00@gmail.com" },
  ];

  return (
    <footer id="contact" className="bg-[#0C0C0C] py-24 px-5 sm:px-8 md:px-10 border-t border-[#D7E2EA]/10 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#7621B0]/10 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-6xl mx-auto flex flex-col items-center relative z-10">
        <FadeIn>
          <h2 className="hero-heading font-black uppercase text-[clamp(3rem,12vw,160px)] leading-none tracking-tight mb-8 text-center">
            Let&apos;s Build
          </h2>
        </FadeIn>

        <FadeIn delay={0.2}>
          <p className="text-[#D7E2EA] font-light text-center max-w-xl mb-12 text-lg sm:text-xl opacity-70">
            Have a project in mind or just want to chat? My inbox is always open.
          </p>
        </FadeIn>

        <FadeIn delay={0.4}>
          <ContactButton 
            label="Get in Touch" 
            onClick={() => window.open('https://www.linkedin.com/in/akshaya-t-53a18231a/', '_blank')} 
          />
        </FadeIn>

        <div className="mt-24 w-full flex flex-col md:flex-row justify-between items-center gap-8 border-t border-[#D7E2EA]/10 pt-10">
          <div className="flex gap-6 sm:gap-8">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative text-[#D7E2EA] hover:text-white p-4 rounded-full bg-white/5 transition-all duration-300 hover:scale-110 hover:bg-white/10"
                title={social.label}
              >
                {/* Individual Icon Glow */}
                <div className="absolute inset-0 bg-[#D7E2EA]/0 group-hover:bg-[#D7E2EA]/5 blur-lg rounded-full transition-all duration-300" />
                <social.icon size={22} className="relative z-10" />
              </a>
            ))}
          </div>

          <div className="text-[#D7E2EA]/30 text-xs sm:text-sm tracking-[0.3em] uppercase font-light flex items-center gap-2 flex-wrap justify-center">
            <span>© 2026 Akshaya Thatikonda — Built with Passion</span>
            {onOpenSpecs && (
              <button 
                onClick={onOpenSpecs}
                className="text-purple-400/50 hover:text-purple-400 font-mono text-[10px] tracking-normal uppercase border border-white/5 hover:border-purple-500/30 px-2 py-0.5 rounded transition-all duration-300 ml-1 bg-white/[0.01] cursor-pointer"
                title="Open developer console & systems telemetry"
              >
                [sys_diagnostics]
              </button>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
