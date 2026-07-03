import FadeIn from './FadeIn';
import { Trophy, Star, Rocket, Users, Calendar } from 'lucide-react';

const ACHIEVEMENTS = [
  {
    title: "Google Gemini Student Campus Ambassador",
    subtitle: "Google, Campus Ambassador Program",
    date: "May 2026 - Present",
    icon: Star,
    color: "#4285F4", // Google Blue
    description: "Driving tech innovation and AI adoption across the campus student community.",
    bullets: [
      "Drove Gemini adoption across campus through tech demos and outreach events, reaching 150+ students.",
      "Coordinated 3+ community engagement initiatives per semester as liaison between Google and campus stakeholders."
    ]
  },
  {
    title: "Executive Member — CSI CVR",
    subtitle: "Student Chapter · Campus Technical Club (Computer Society of India)",
    date: "Jan 2026 - Present",
    icon: Users,
    color: "#9C27B0", // CSI Purple/Amethyst
    description: "Leading technical community initiatives, hosting software workshops, and mentoring peers.",
    bullets: [
      "Organized workshops, coding competitions, and technical events for a 100+ member chapter.",
      "Led cross-team coordination and peer knowledge-sharing across 5+ technical events per semester."
    ]
  },
  {
    title: "Runner-Up at CodeNyx",
    subtitle: "Competitive Hackathon",
    icon: Trophy,
    color: "#FFD700", // Gold
    description: "Secured runner-up standing in CodeNyx, demonstrating analytical and rapid technical problem-solving under tight timelines."
  },
  {
    title: "Open Source Contributor at GSSoC'26",
    subtitle: "GirlScript Summer of Code",
    icon: Rocket,
    color: "#E040FB", // Hot Pink/Magenta
    description: "Contributed high-quality feature additions and bug fixes to open source web repositories during GSSoC 2026."
  }
];

export default function AchievementsSection() {
  return (
    <section id="achievements" className="bg-[#0C0C0C] py-24 px-5 sm:px-8 md:px-10 relative overflow-hidden">
      {/* Subtle top divider to separate sections visually */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[85%] h-[1px] bg-gradient-to-r from-transparent via-[#D7E2EA]/10 to-transparent" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <FadeIn>
          <h2 className="hero-heading font-black uppercase text-[clamp(2.5rem,8vw,100px)] leading-none tracking-tight mb-4 text-center">
            Achievements
          </h2>
        </FadeIn>
        
        <FadeIn delay={0.1}>
          <p className="text-center text-[#D7E2EA]/60 font-light max-w-2xl mb-16 sm:mb-20 md:mb-24 mx-auto text-[clamp(0.9rem,1.5vw,1.15rem)]">
            A track record of leadership roles, open-source milestones, and competitive accomplishments.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {ACHIEVEMENTS.map((item, index) => (
            <FadeIn
              key={index}
              delay={index * 0.1}
              className="group relative p-8 rounded-[32px] border-2 border-[#D7E2EA]/10 bg-[#121212] hover:border-[#D7E2EA]/30 transition-all duration-500 overflow-hidden flex flex-col justify-between"
            >
              {/* Colored left bar highlight */}
              <div className="absolute top-0 left-0 w-1.5 h-full transition-all duration-500 group-hover:w-2" style={{ backgroundColor: item.color }} />
              
              <div>
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 group-hover:scale-105 transition-all duration-300 shrink-0">
                      <item.icon size={26} color={item.color} />
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-xl font-semibold tracking-wide text-white group-hover:text-white/95 transition-colors">
                        {item.title}
                      </h3>
                      {item.subtitle && (
                        <p className="text-xs text-[#D7E2EA]/50 font-mono mt-1 font-medium">
                          {item.subtitle}
                        </p>
                      )}
                    </div>
                  </div>
                  
                  {item.date && (
                    <span className="shrink-0 text-[11px] font-mono px-3 py-1.5 rounded-xl bg-white/5 border border-white/5 text-[#D7E2EA]/60 flex items-center gap-1.5 self-start">
                      <Calendar size={12} style={{ color: item.color }} />
                      {item.date}
                    </span>
                  )}
                </div>

                {item.description && (
                  <p className="text-sm text-[#D7E2EA]/75 font-light leading-relaxed mb-4">
                    {item.description}
                  </p>
                )}

                {item.bullets && item.bullets.length > 0 && (
                  <ul className="space-y-3 mt-5 border-t border-white/5 pt-5">
                    {item.bullets.map((bullet, bIndex) => (
                      <li key={bIndex} className="text-xs sm:text-sm text-[#D7E2EA]/70 font-light leading-relaxed flex items-start gap-3">
                        <span className="w-1.5 h-1.5 rounded-full mt-2 shrink-0 opacity-80" style={{ backgroundColor: item.color }} />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Watermark in background */}
              <div className="absolute -right-8 -bottom-8 opacity-[0.02] group-hover:opacity-[0.05] transition-opacity duration-500 pointer-events-none">
                <item.icon size={160} />
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

