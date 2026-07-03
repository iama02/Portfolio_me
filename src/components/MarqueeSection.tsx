import { useEffect, useRef, useState } from 'react';

const IMAGES = [
  "/Picture1.png",
  "/Picture2.png",
  "/Picture3.png",
  "/Picture4.png",
  "/Picture6.png",
  "/Picture5.png",
  "/Picture7.png",
];

const row1Images = [...IMAGES, ...IMAGES, ...IMAGES, ...IMAGES];
const row2Images = [...IMAGES, ...IMAGES, ...IMAGES, ...IMAGES].reverse();

export default function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getOffset = () => {
    if (!sectionRef.current) return 0;
    const rect = sectionRef.current.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    return (window.scrollY - sectionTop + window.innerHeight) * 0.3;
  };

  const offset = getOffset();

  return (
    <section ref={sectionRef} className="bg-[#0C0C0C] pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden select-none">
      {/* Row 1 */}
      <div 
        className="flex gap-3 mb-3 whitespace-nowrap will-change-transform"
        style={{ transform: `translateX(${offset - 200}px)` }}
      >
        {row1Images.map((src, i) => (
          <img
            key={`row1-${i}`}
            src={src}
            alt="Marquee Item"
            loading="lazy"
            className="w-[240px] h-[160px] sm:w-[420px] sm:h-[270px] rounded-2xl object-cover shrink-0 opacity-65 grayscale-[35%] brightness-[0.8] hover:opacity-100 hover:grayscale-0 hover:brightness-100 transition-all duration-500"
          />
        ))}
      </div>

      {/* Row 2 */}
      <div 
        className="flex gap-3 whitespace-nowrap will-change-transform"
        style={{ transform: `translateX(${-(offset - 200)}px)` }}
      >
        {row2Images.map((src, i) => (
          <img
            key={`row2-${i}`}
            src={src}
            alt="Marquee Item"
            loading="lazy"
            className="w-[240px] h-[160px] sm:w-[420px] sm:h-[270px] rounded-2xl object-cover shrink-0 opacity-65 grayscale-[35%] brightness-[0.8] hover:opacity-100 hover:grayscale-0 hover:brightness-100 transition-all duration-500"
          />
        ))}
      </div>
    </section>
  );
}
