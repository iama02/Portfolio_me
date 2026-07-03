import { motion, useSpring, useTransform } from 'motion/react';
import React, { useRef, useState } from 'react';

interface MagnetProps {
  children: React.ReactNode;
  padding?: number;
  strength?: number;
  className?: string;
  activeTransition?: string;
  inactiveTransition?: string;
}

export default function Magnet({
  children,
  padding = 150,
  strength = 3,
  className,
}: MagnetProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const mouseX = useSpring(0, { damping: 15, stiffness: 150 });
  const mouseY = useSpring(0, { damping: 15, stiffness: 150 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;

    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    
    const centerX = left + width / 2;
    const centerY = top + height / 2;

    const distanceX = clientX - centerX;
    const distanceY = clientY - centerY;
    
    const distance = Math.sqrt(distanceX ** 2 + distanceY ** 2);

    if (distance < padding + width / 2) {
      setIsHovered(true);
      mouseX.set(distanceX / strength);
      mouseY.set(distanceY / strength);
    } else {
      setIsHovered(false);
      mouseX.set(0);
      mouseY.set(0);
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  const x = useTransform(mouseX, (val) => val);
  const y = useTransform(mouseY, (val) => val);

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
      style={{ isolation: 'isolate' }}
    >
      <motion.div
        style={{
          x,
          y,
          willChange: 'transform',
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}
