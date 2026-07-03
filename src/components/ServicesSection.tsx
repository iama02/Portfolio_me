import React from 'react';
import FadeIn from './FadeIn';
import { 
  Code2, 
  Server, 
  BrainCircuit, 
  GitMerge, 
  FileCode2,
  Atom, 
  Braces, 
  Palette, 
  Zap, 
  Activity, 
  Database, 
  Flame, 
  Network, 
  Sparkles, 
  Bot, 
  MessageSquareCode, 
  Terminal, 
  Binary, 
  GitBranch, 
  Award, 
  RefreshCw, 
  Users, 
  Coffee, 
  Puzzle, 
  Cpu, 
  Globe, 
  LineChart
} from 'lucide-react';

const TECH_ICONS: Record<string, React.ComponentType<{ className?: string; size?: number }>> = {
  "React.js": Atom,
  "Next.js": Globe,
  "TypeScript": Braces,
  "Tailwind CSS": Palette,
  "Framer Motion": Activity,
  "Vite": Zap,
  "Node.js": Cpu,
  "Express.js": Server,
  "MongoDB": Database,
  "PostgreSQL": Database,
  "Firebase": Flame,
  "REST APIs": Network,
  "Gemini API": Sparkles,
  "AI Agents": Bot,
  "LLMs": MessageSquareCode,
  "Prompt Engineering": Terminal,
  "Python": Binary,
  "Data Science": LineChart,
  "Git / GitHub": GitBranch,
  "GSSoC '26": Award,
  "CI / CD": RefreshCw,
  "Linux": Terminal,
  "Team Workspaces": Users,
  "Data Structures": GitMerge,
  "Algorithms": Binary,
  "DSA in Java": Coffee,
  "SQL": Database,
  "Logical Problem Solving": Puzzle
};

function TechIcon({ name }: { name: string }) {
  const IconComponent = TECH_ICONS[name] || Code2;
  return <IconComponent className="w-3.5 h-3.5 transition-transform duration-300 group-hover:scale-110 shrink-0 text-white/70" />;
}

const SKILLS_DATA = [
  {
    id: "01",
    name: "Frontend Alchemy",
    icon: Code2,
    tagline: "UI / UX & Dynamic Animations",
    description: "Crafting highly responsive, interactive, and performance-optimized user interfaces with modern reactive paradigms.",
    technologies: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Vite"],
    glowColor: "rgba(59, 130, 246, 0.15)" // Blue
  },
  {
    id: "02",
    name: "Backend Architecture",
    icon: Server,
    tagline: "APIs, Security & Databases",
    description: "Developing robust backend infrastructures, scalable REST APIs, and managing secure cloud-hosted databases.",
    technologies: ["Node.js", "Express.js", "MongoDB", "PostgreSQL", "Firebase", "REST APIs"],
    glowColor: "rgba(168, 85, 247, 0.15)" // Purple
  },
  {
    id: "03",
    name: "AI & Intelligent Systems",
    icon: BrainCircuit,
    tagline: "AI Agents & Dynamic Workflows",
    description: "Integrating modern LLMs and building smart, autonomous AI agents to build highly automated digital products.",
    technologies: ["Gemini API", "AI Agents", "LLMs", "Prompt Engineering", "Python", "Data Science"],
    glowColor: "rgba(236, 72, 153, 0.15)" // Pink
  },
  {
    id: "04",
    name: "Open Source & Workflow",
    icon: GitMerge,
    tagline: "Collaborative Git Ecosystems",
    description: "Contributing actively to open-source communities. Well-versed in professional code reviews and collaborative Git flows.",
    technologies: ["Git / GitHub", "GSSoC '26", "CI / CD", "Linux", "Team Workspaces"],
    glowColor: "rgba(249, 115, 22, 0.15)" // Orange
  },
  {
    id: "05",
    name: "CS Core & Problem Solving",
    icon: FileCode2,
    tagline: "Data Structures & Algorithms",
    description: "Strong logical foundation. Writing clean, efficient, and well-documented code for complex mathematical or programmatic tasks.Solved 200+ problems on LeetCode",
    technologies: ["Data Structures", "Algorithms", "DSA in Java", "SQL", "Logical Problem Solving"],
    glowColor: "rgba(16, 185, 129, 0.15)" // Emerald
  }
];

export default function ServicesSection() {
  return (
    <section id="skills" className="bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 text-[#D7E2EA] relative overflow-hidden">
      {/* Decorative subtle top border */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[85%] h-[1px] bg-gradient-to-r from-transparent via-[#D7E2EA]/15 to-transparent" />
      
      <div className="max-w-6xl mx-auto flex flex-col items-center relative z-10">
        <FadeIn duration={0.8}>
          <h2 className="hero-heading font-black uppercase text-[clamp(2.5rem,8vw,100px)] mb-4 leading-none text-center">
            Skills & Stack
          </h2>
        </FadeIn>
        
        <FadeIn duration={0.8} delay={0.1}>
          <p className="text-center text-[#D7E2EA]/60 font-light max-w-2xl mb-16 sm:mb-20 md:mb-24 text-[clamp(0.9rem,1.5vw,1.15rem)]">
            A comprehensive curation of technologies, workflows, and core domains I master to build intelligent digital experiences.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 w-full max-w-5xl">
          {SKILLS_DATA.map((skill, index) => {
            const Icon = skill.icon;
            // The third item can take full width on desktop if desired, or we keep them evenly split
            const isFullWidth = index === SKILLS_DATA.length - 1;
            
            return (
              <FadeIn
                key={skill.id}
                delay={index * 0.1}
                className={`group relative p-8 rounded-[32px] border-2 border-[#D7E2EA]/10 bg-[#121212] hover:border-[#D7E2EA]/30 hover:bg-[#141414] transition-all duration-500 overflow-hidden ${
                  isFullWidth ? "md:col-span-2" : ""
                }`}
              >
                {/* Neon Hover Background Glow */}
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none blur-[40px] rounded-[32px]" 
                  style={{
                    background: `radial-gradient(circle at 10% 10%, ${skill.glowColor}, transparent 50%)`
                  }}
                />

                {/* Accent Top Bar */}
                <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-transparent via-[#D7E2EA]/15 to-transparent" />

                <div className="flex flex-col h-full justify-between relative z-10">
                  <div>
                    {/* Header: Icon & Big Number */}
                    <div className="flex justify-between items-center mb-6">
                      <div className="p-4 rounded-2xl bg-white/5 border border-white/10 group-hover:bg-white/10 group-hover:border-white/20 transition-all duration-300">
                        <Icon className="w-6 h-6 text-white group-hover:scale-110 transition-transform duration-300" />
                      </div>
                      <span className="font-mono text-xs text-[#D7E2EA]/30 tracking-widest uppercase font-medium">
                        Area // {skill.id}
                      </span>
                    </div>

                    {/* Title & Tagline */}
                    <div className="space-y-1 mb-4">
                      <h3 className="font-semibold uppercase text-xl sm:text-2xl tracking-wide text-white">
                        {skill.name}
                      </h3>
                      <p className="text-xs uppercase tracking-widest text-[#D7E2EA]/40 font-mono">
                        {skill.tagline}
                      </p>
                    </div>

                    {/* Description */}
                    <p className="font-light leading-relaxed text-[#D7E2EA]/75 text-sm sm:text-base mb-8 max-w-2xl">
                      {skill.description}
                    </p>
                  </div>

                  {/* Tech stack pills */}
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.2em] text-[#D7E2EA]/30 mb-3 font-mono">
                      Tech Stack / tools
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {skill.technologies.map((tech) => (
                        <span 
                          key={tech}
                          className="bg-white/[0.03] border border-white/5 hover:border-white/15 text-white/80 hover:text-white px-3 py-1.5 rounded-xl text-xs font-mono tracking-wider transition-all duration-300 cursor-default flex items-center gap-1.5"
                        >
                          <TechIcon name={tech} />
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Huge Watermark Icon inside Card */}
                <div className="absolute -right-6 -bottom-6 opacity-[0.02] group-hover:opacity-[0.04] transition-opacity duration-500 pointer-events-none">
                  <Icon size={140} />
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
