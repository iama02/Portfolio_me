import FadeIn from './FadeIn';
import AnimatedText from './AnimatedText';
import ContactButton from './ContactButton';

export default function AboutSection() {
  return (
    <section id="about" className="relative min-h-screen w-full flex flex-col items-center justify-center px-5 sm:px-8 md:px-10 py-20 overflow-hidden">
      {/* Decorative Icons */}
      <FadeIn x={-80} delay={0.1} duration={0.9} className="absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] z-0 hidden md:block">
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png"
          alt="Decoration"
          className="w-[120px] sm:w-[160px] md:w-[210px] opacity-60"
        />
      </FadeIn>
      <FadeIn x={-80} delay={0.25} duration={0.9} className="absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] z-0 hidden md:block">
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png"
          alt="Decoration"
          className="w-[100px] sm:w-[140px] md:w-[180px] opacity-60"
        />
      </FadeIn>
      <FadeIn x={80} delay={0.15} duration={0.9} className="absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] z-0 hidden md:block">
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png"
          alt="Decoration"
          className="w-[120px] sm:w-[160px] md:w-[210px] opacity-60"
        />
      </FadeIn>
      <FadeIn x={80} delay={0.3} duration={0.9} className="absolute bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] z-0 hidden md:block">
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png"
          alt="Decoration"
          className="w-[130px] sm:w-[170px] md:w-[220px] opacity-60"
        />
      </FadeIn>

      <div className="relative z-10 flex flex-col items-center text-center max-w-4xl">
        <FadeIn y={40} duration={1}>
          <h2 className="hero-heading font-black uppercase leading-none tracking-tight text-[clamp(3rem,12vw,160px)] mb-12 sm:mb-16 md:mb-20">
            About me
          </h2>
        </FadeIn>

        <AnimatedText
          text="I'm a B.Tech CSE student who loves turning ideas into real, user-friendly digital experiences. From building full-stack applications to contributing to open source through GSSoC, I enjoy learning by creating projects that solve actual problems. I'm especially passionate about modern UI, smooth user experiences, and constantly pushing myself to grow as a developer.Lately, I've also been diving into AI agents and AI-driven applications, exploring how intelligent systems can make digital experiences smarter and more useful."
          className="text-[#D7E2EA] font-medium leading-[1.8] tracking-wide max-w-[720px] text-[clamp(1.1rem,2.2vw,1.4rem)] mb-20 sm:mb-24 md:mb-32"
        />

        <FadeIn delay={0.2} className="w-full flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center">
          <ContactButton 
            label="Let's Connect" 
            onClick={() => {
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
            }} 
          />
          <a
            href="/MyResume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full uppercase tracking-widest font-medium text-white/90 hover:text-white transition-all duration-300 px-8 py-3.5 sm:px-10 sm:py-4 border border-white/10 hover:border-white/40 hover:bg-white/[0.03] text-xs sm:text-sm hover:scale-105 active:scale-95 text-center min-w-[200px]"
          >
            Download Resume
          </a>
        </FadeIn>
      </div>
    </section>
  );
}
