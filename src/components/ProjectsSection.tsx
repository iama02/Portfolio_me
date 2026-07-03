import { motion, useScroll, useTransform } from 'motion/react';
import React, { useRef, useState } from 'react';
import FadeIn from './FadeIn';
import LiveProjectButton from './LiveProjectButton';
import { 
  SakhiMarketMockup, 
  GithubProfileMockup, 
  CampusMitraAuthMockup, 
  CampusMitraBorrowMockup, 
  CampusMitraLostFound, 
  CampusMitraHomeMockup 
} from './ProjectMockups';

const renderVisual = (src: string, alt: string, className: string = "w-full h-full object-cover") => {
  if (src === "/input_file_6.png") {
    return <SakhiMarketMockup />;
  }
  if (src === "/input_file_1.png") {
    return <GithubProfileMockup />;
  }
  if (src === "/input_file_2.png") {
    return <CampusMitraHomeMockup />;
  }
  if (src === "/input_file_3.png") {
    return <CampusMitraAuthMockup />;
  }
  if (src === "/input_file_4.png") {
    return <CampusMitraBorrowMockup />;
  }
  if (src === "/input_file_5.png") {
    return <CampusMitraLostFound />;
  }
  
  return (
    <img 
      src={src} 
      alt={alt} 
      className={className} 
      referrerPolicy="no-referrer"
    />
  );
};

const PROJECTS = [
  {
    id: "01",
    name: "SakhiMarket",
    category: "Full-Stack Marketplace",
    description: "An AI-powered e-commerce platform focused on empowering local and women-led independent businesses with a clean shopping experience, product management, and a premium aesthetic.",
    images: [
      "/Picture5.png",
      "/Picture6.png",
      "/Picture7.png"
    ],
    link: "#",
    technologies: ["React.js", "Tailwind CSS", "Firebase Auth", "Firestore", "Gemini AI API", "Framer Motion"]
  },
  {
    id: "02",
    name: "CampusMitra",
    category: "Student Platform",
    description: "A comprehensive student community hub simplifying campus peer-tutoring, textbook rentals, and AI-assisted Lost & Found matching for faster item recovery.",
    images: [
      "/Picture1.png",
      "/Picture2.png",
      "/Picture3.png",
      "/Picture4.png"
    ],
    link: "https://campusmitra-85k5.onrender.com",
    technologies: ["React.js", "Express.js", "Node.js", "MongoDB", "Tailwind CSS", "Gemini AI API", "Render"]
  }
];

interface CardProps {
  project: typeof PROJECTS[0];
  index: number;
  progress: any;
  targetScale: number;
  range: [number, number];
  key?: React.Key;
}

const Card = ({ project, index, progress, targetScale, range }: CardProps) => {
  const container = useRef(null);
  const scale = useTransform(progress, range, [1, targetScale]);
  
  // Custom interactive state for sub-detail image toggles
  const [activeDetailIndex, setActiveDetailIndex] = useState(1);

  // Safe accessor to dynamic sub-detail screenshots
  const support2Img = project.images[activeDetailIndex] || project.images[1];

  return (
    <div ref={container} className="h-screen flex items-center justify-center sticky top-0 px-4 sm:px-6 md:px-8">
      <motion.div
        style={{
          scale,
          top: `calc(4vh + ${index * 24}px)`,
        }}
        className="w-full max-w-6xl h-[82vh] bg-[#0C0C0C] border-2 border-[#D7E2EA] rounded-[30px] sm:rounded-[50px] md:rounded-[60px] p-6 sm:p-10 md:p-12 flex flex-col relative overflow-hidden"
      >
        {/* Top Row */}
        <div className="flex flex-row justify-between items-end mb-6 sm:mb-8 gap-4">
          <div className="flex items-end gap-3 sm:gap-6">
            <span className="font-black text-[clamp(2.5rem,8vw,90px)] leading-none text-white">
              {project.id}
            </span>
            <div className="space-y-1 pb-1">
              <span className="text-[10px] sm:text-xs uppercase tracking-widest text-[#D7E2EA]/50 font-semibold">
                {project.category}
              </span>
              <h3 className="font-medium text-[clamp(1.1rem,2.2vw,2.2rem)] leading-tight text-white">
                {project.name}
              </h3>
            </div>
          </div>
          <div className="scale-90 sm:scale-100 origin-bottom-right shrink-0">
            <LiveProjectButton link={project.link} />
          </div>
        </div>

        {/* Project Description Header Inside Card */}
        <p className="text-xs sm:text-sm text-[#D7E2EA]/70 mb-4 max-w-4xl font-light leading-relaxed">
          {project.description}
        </p>

        {/* Tech Stack List */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.technologies.map((tech) => (
            <span 
              key={tech}
              className="bg-white/[0.04] border border-white/5 hover:border-white/15 text-[#D7E2EA]/80 hover:text-white px-2.5 py-1 rounded-lg text-[10px] sm:text-xs font-mono tracking-wider transition-all duration-300 cursor-default"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Content / Images Showcase Grid */}
        <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
          <div className="grid grid-cols-1 lg:grid-cols-[45%_55%] gap-6 sm:gap-8 min-h-full">
            
            {/* Left side: Supporting screenshots */}
            <div className="flex flex-col gap-6 sm:gap-8 h-full">
              
              {/* Supporting Block 1 (E.g. Auth portal or first detail) */}
              <div className="flex-1 min-h-[140px] sm:min-h-[220px] rounded-[24px] overflow-hidden border border-white/10 relative group/sub shadow-lg bg-[#141414]">
                {renderVisual(
                  project.images[0], 
                  `${project.name} Detail 1`, 
                  "w-full h-full object-cover brightness-[0.9] hover:brightness-100 transition-all duration-500"
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-transparent to-transparent opacity-100 sm:opacity-0 group-hover/sub:opacity-100 transition-opacity duration-300 p-4 sm:p-6 flex flex-col justify-end">
                  <span className="text-[10px] sm:text-xs uppercase tracking-widest text-blue-400 font-bold">
                    {project.id === "02" ? "Auth Portal" : "Dynamic Setup"}
                  </span>
                  <p className="text-[10px] text-white/60 mt-1 font-light">
                    {project.id === "02" ? "Custom secured registration & academic sign-in interface." : "Responsive product customization blocks."}
                  </p>
                </div>
              </div>
              
              {/* Supporting Block 2 (With sub-tabs switcher for CampusMitra) */}
              <div className="flex-1 min-h-[160px] sm:min-h-[240px] rounded-[24px] overflow-hidden border border-white/10 relative group/sub shadow-lg bg-[#141414]">
                {renderVisual(
                  support2Img, 
                  `${project.name} Detail 2`, 
                  "w-full h-full object-cover brightness-[0.9] hover:brightness-100 transition-all duration-500"
                )}
                
                {/* Switcher & Description Overlay (if multiple images are provided, i.e. CampusMitra) */}
                {project.images.length > 3 ? (
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent flex flex-col justify-end p-5">
                    <span className="text-[10px] sm:text-xs uppercase tracking-widest text-indigo-400 font-bold mb-1">
                      {activeDetailIndex === 1 ? "Borrow & Rent Feature" : "AI Lost & Found Matching"}
                    </span>
                    <p className="text-[10px] sm:text-xs text-white/70 font-light leading-relaxed mb-4 max-w-sm">
                      {activeDetailIndex === 1 
                        ? "Interactive sharing hub where students list, request, book used items and manage reservations peer-to-peer." 
                        : "Advanced smart similarity engine scan that cross-references reported found items to notify potential owners instantly."
                      }
                    </p>
                    <div className="flex flex-row flex-wrap gap-2 z-30">
                      <button 
                        onClick={(e) => { e.stopPropagation(); setActiveDetailIndex(1); }}
                        className={`px-3 py-1.5 rounded-full text-[9px] uppercase tracking-wider transition-all duration-300 border backdrop-blur-md ${activeDetailIndex === 1 ? 'bg-white text-black font-semibold border-white shadow-md shadow-white/10' : 'bg-black/60 text-white/50 border-white/10 hover:text-white hover:border-white/30'}`}
                      >
                        Borrow & Rent
                      </button>
                      <button 
                        onClick={(e) => { e.stopPropagation(); setActiveDetailIndex(3); }}
                        className={`px-3 py-1.5 rounded-full text-[9px] uppercase tracking-wider transition-all duration-300 border backdrop-blur-md ${activeDetailIndex === 3 ? 'bg-blue-600/95 text-white font-semibold border-blue-500 shadow-md shadow-blue-500/20' : 'bg-black/60 text-white/50 border-white/10 hover:text-white hover:border-white/30'}`}
                      >
                        Lost & Found AI
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-100 sm:opacity-0 group-hover/sub:opacity-100 transition-opacity duration-300 p-4 sm:p-6 flex flex-col justify-end">
                    <span className="text-[10px] sm:text-xs uppercase tracking-widest text-[#D7E2EA]/70 font-bold">
                      Functional Blocks
                    </span>
                    <p className="text-[10px] text-white/60 mt-1 font-light">
                      Visualized modular elements optimized for smooth engagement.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Right side: Prominent Feature Showcase */}
            <div className="rounded-[24px] sm:rounded-[30px] overflow-hidden min-h-[220px] sm:min-h-[350px] lg:h-full border border-white/10 relative group/featured shadow-2xl">
              {renderVisual(
                project.images[2], 
                `${project.name} Main Featured Showcase`, 
                "w-full h-full object-cover brightness-[0.92] contrast-[1.05] hover:scale-[1.02] transition-all duration-750"
              )}
              
              {/* Premium cinematic blend overlay & cool/dark shading grading so bright screenshots blend beautifully */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0C]/90 via-[#0C0C0C]/20 to-transparent pointer-events-none z-10" />
              <div className="absolute inset-0 bg-blue-500/[0.03] mix-blend-color pointer-events-none z-10 animate-pulse duration-5000" />
              
              {/* Corner Accent Glow */}
              <div className="absolute top-4 right-4 bg-white/5 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-full opacity-60 group-hover/featured:opacity-90 transition-opacity duration-300 z-20 pointer-events-none">
                <span className="text-[9px] uppercase tracking-widest text-white font-medium">Main Showcase</span>
              </div>
            </div>

          </div>
          <div className="h-8 lg:hidden" /> {/* Extra padding for mobile scroll */}
        </div>

        {/* Subtle Bottom Shade Glow */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#0C0C0C] to-transparent pointer-events-none z-20" />
      </motion.div>
    </div>
  );
};

export default function ProjectsSection() {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start start', 'end end']
  });

  return (
    <section 
      id="projects" 
      ref={container} 
      className="relative bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 z-10 pt-20 pb-[50vh]"
    >
      <div className="max-w-6xl mx-auto px-5 mb-10">
        <FadeIn>
          <h2 className="hero-heading font-black uppercase text-[clamp(3rem,12vw,160px)] leading-none tracking-tight text-center">
            Projects
          </h2>
        </FadeIn>
      </div>

      <div className="relative">
        {PROJECTS.map((project, i) => {
          const targetScale = 1 - (PROJECTS.length - 1 - i) * 0.05;
          const range = [i * (1 / PROJECTS.length), 1];
          return (
            <Card 
              key={project.id} 
              project={project} 
              index={i} 
              progress={scrollYProgress} 
              targetScale={targetScale}
              range={range as [number, number]}
            />
          );
        })}
      </div>
    </section>
  );
}
