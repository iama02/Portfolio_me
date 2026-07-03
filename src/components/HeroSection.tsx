import { useState, useEffect, useRef } from 'react';
import FadeIn from './FadeIn';
import Magnet from './Magnet';
import ContactButton from './ContactButton';
import { Github, Linkedin, Mail, Volume2, VolumeX } from 'lucide-react';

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

export default function HeroSection() {
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [srcIndex, setSrcIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const [hasInteracted, setHasInteracted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const videoSrcs = [
    "/intro.mp4",
    "/public/intro.mp4"
  ];

  const handleVideoError = () => {
    if (srcIndex < videoSrcs.length - 1) {
      setSrcIndex(prev => prev + 1);
    } else {
      setVideoError(true);
      setVideoPlaying(false);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      const nextMuted = !isMuted;
      videoRef.current.muted = nextMuted;
      setIsMuted(nextMuted);
      setHasInteracted(true);
    }
  };

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.load();
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setVideoPlaying(true);
            setVideoError(false);
          })
          .catch((err) => {
            console.log("Autoplay or fallback attempt blocked/failed:", err);
          });
      }
    }
  }, [srcIndex]);

  const socialLinks = [
    { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/akshaya-t-53a18231a/" },
    { icon: Github, label: "GitHub", href: "https://github.com/iama02" },
    { icon: XIcon, label: "X", href: "https://x.com/AkshayaThatiko1" },
  ];

  return (
    <section id="home" className="relative h-screen w-full flex flex-col overflow-hidden clip-path-hero bg-[#0C0C0C]">
      
      {/* Full-Screen Movie Background (Video or Image Fallback) */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
        
        {/* Base Fallback Image Layer */}
        <img
          src="/input_file_0.jpeg"
          alt="Akshaya Portrait Backdrop"
          className="absolute inset-0 w-full h-full object-cover lg:object-[78%_20%] sm:object-[70%_30%] object-center brightness-[0.75] contrast-[1.05] saturate-[0.85]"
        />

        {/* Cinematic Live Intro Video Layer */}
        {!videoError && (
          <video
            ref={videoRef}
            src={videoSrcs[srcIndex]}
            autoPlay
            muted={isMuted}
            loop
            playsInline
            preload="auto"
            className={`absolute inset-0 w-full h-full object-cover lg:object-[78%_45%] sm:object-[70%_50%] object-center transition-opacity duration-1000 ${
              videoPlaying ? 'opacity-100' : 'opacity-0'
            }`}
            onPlay={() => {
              setVideoPlaying(true);
              setVideoError(false);
            }}
            onError={handleVideoError}
          />
        )}

        {/* Clean, Non-Muddy Cinematic Overlays (Finely tuned for absolute text legibility and cinematic depth) */}
        {/* Horizontal Gradient for flawless Text readability on the left (lightened for a more breathable, less heavy feel) */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/35 to-transparent z-10 pointer-events-none" />
        
        {/* Vertical Ambient Transitions to blend with page borders */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-transparent to-[#0C0C0C] z-10 pointer-events-none" />
        
        {/* Vignette focused on the right subject center but softened to prevent an overly dark look */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0)_50%,rgba(12,12,12,0.75)_100%)] sm:bg-[radial-gradient(circle_at_70%_50%,rgba(0,0,0,0)_55%,rgba(12,12,12,0.80)_100%)] lg:bg-[radial-gradient(circle_at_78%_45%,rgba(0,0,0,0)_60%,rgba(12,12,12,0.82)_100%)] z-10 pointer-events-none" />
        
        {/* Subtle, cool futuristic ambient bloom behind the left column for high-end cinematic studio illumination */}
        <div className="absolute left-[10%] top-[25%] w-[450px] h-[450px] bg-blue-500/[0.04] blur-[120px] rounded-full pointer-events-none z-10" />
        <div className="absolute left-[15%] top-[35%] w-[350px] h-[350px] bg-purple-500/[0.025] blur-[150px] rounded-full pointer-events-none z-10" />

        {/* Ambient blue/cyan mist accent color tint */}
        <div className="absolute inset-0 bg-blue-500/[0.01] mix-blend-color pointer-events-none z-10 animate-pulse duration-[10000ms]" />
      </div>

      {/* Floating Socials Doc (Desktop) */}
      <div className="fixed left-8 top-1/2 -translate-y-1/2 z-[100] hidden lg:flex flex-col gap-6">
        <FadeIn x={-50} duration={1} delay={1}>
          <div className="flex flex-col gap-6 p-3 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative p-3 rounded-full hover:bg-white/10 transition-all duration-300"
                title={social.label}
              >
                <div className="absolute inset-0 bg-blue-500/0 group-hover:bg-blue-500/20 blur-md rounded-full transition-all" />
                <social.icon size={20} className="text-[#D7E2EA] group-hover:text-white group-hover:scale-110 transition-all" />
              </a>
            ))}
          </div>
        </FadeIn>
      </div>

      {/* Hero Content */}
      <div className="flex-1 flex items-center justify-start relative px-6 md:px-12 lg:px-20 z-20 pt-20">
        <div className="w-full max-w-7xl mx-auto">
          {/* Constrained layout targeting extreme left negative space */}
          <div className="max-w-2xl text-left flex flex-col items-start">
            <div className="overflow-hidden mb-5 lg:mb-6">
              <FadeIn y={40} delay={0.15} duration={1}>
                <h1 className="hero-heading font-black uppercase tracking-tighter leading-[0.95] text-[10vw] sm:text-[8vw] md:text-[7vw] lg:text-[4.8vw] xl:text-[5rem] 2xl:text-[5.5rem] text-white">
                  Hi, i&apos;m <br /> akshaya
                </h1>
              </FadeIn>
            </div>

            <FadeIn y={20} delay={0.35} duration={0.8} className="max-w-md mb-8 lg:mb-10">
              <p className="font-light uppercase tracking-[0.25em] leading-relaxed text-[0.65rem] sm:text-[0.75rem] md:text-[0.8rem] text-[#D7E2EA]/85">
                a full-stack developer passionate about building impactful, scalable, and user-friendly digital experiences
              </p>
            </FadeIn>

            <FadeIn y={20} delay={0.5} duration={0.8}>
              <div className="flex flex-col sm:flex-row gap-6 items-center relative group">
                <div className="absolute -inset-2 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full blur-xl opacity-75 group-hover:opacity-100 transition duration-1000 animate-pulse pointer-events-none" />
                <ContactButton 
                  label="Let's Connect" 
                  className="px-8 py-3.5 md:px-10 md:py-4 min-w-[200px] text-xs uppercase tracking-widest shadow-xl shadow-blue-500/10 z-10 relative"
                  onClick={() => {
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                  }} 
                />
                <div className="flex items-center gap-4 sm:gap-6 z-10">
                  <a 
                    href="#projects"
                    className="text-[0.7rem] uppercase tracking-[0.3em] text-[#D7E2EA]/60 hover:text-blue-400 hover:tracking-[0.4em] transition-all duration-300"
                  >
                    View Projects
                  </a>
                  <span className="text-white/10 select-none">|</span>
                  <a 
                    href="/MyResume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[0.7rem] uppercase tracking-[0.3em] text-[#D7E2EA]/60 hover:text-purple-400 hover:tracking-[0.4em] transition-all duration-300"
                  >
                    Resume
                  </a>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>

      {/* Cinematic Audio Toggle Control (Bottom-Right) */}
      {!videoError && videoPlaying && (
        <div className="absolute bottom-8 right-6 md:right-12 lg:right-20 z-30 flex items-center gap-3">
          {/* Subtle instruction helper with smooth fade-out state */}
          <div className={`text-[0.65rem] uppercase tracking-[0.2em] bg-black/40 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/5 transition-all duration-700 ease-in-out pointer-events-none ${
            hasInteracted ? 'opacity-0 scale-95 translate-x-3 pointer-events-none' : 'opacity-100 scale-100 translate-x-0 animate-pulse text-[#D7E2EA]/80'
          }`}>
            Enable Intro Audio
          </div>

          <button
            onClick={toggleMute}
            className="group relative flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full bg-black/30 hover:bg-black/50 border border-white/15 backdrop-blur-md transition-all duration-300 shadow-xl shadow-blue-500/15 cursor-pointer active:scale-95 hover:scale-105"
            aria-label={isMuted ? "Unmute video introduction" : "Mute video introduction"}
          >
            {/* Soft pulse cue to indicate audio option */}
            {isMuted && !hasInteracted && (
              <span className="absolute -inset-1 rounded-full border border-blue-500/40 animate-ping pointer-events-none duration-[2500ms]" />
            )}

            {/* Glowing visual backdrop */}
            <div className="absolute inset-0 rounded-full bg-blue-500/0 group-hover:bg-blue-500/20 blur-md transition-all duration-300 pointer-events-none" />

            {isMuted ? (
              <VolumeX className="w-4 h-4 md:w-5 md:h-5 text-[#D7E2EA] group-hover:text-white transition-colors" />
            ) : (
              <Volume2 className="w-4 h-4 md:w-5 md:h-5 text-blue-400 group-hover:text-blue-300 transition-colors" />
            )}
          </button>
        </div>
      )}

    </section>
  );
}
