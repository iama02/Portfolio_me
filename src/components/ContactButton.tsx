import { cn } from '@/src/lib/utils';

interface ContactButtonProps {
  label?: string;
  className?: string;
  onClick?: () => void;
}

export default function ContactButton({
  label = "Contact Me",
  className,
  onClick,
}: ContactButtonProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "rounded-full uppercase tracking-widest font-medium text-white transition-all duration-300",
        "px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4",
        "text-xs sm:text-sm md:text-base",
        "shadow-[0px_4px_4px_rgba(181,1,167,0.25),4px_4px_12px_#7721B1_inset]",
        "outline-white outline-2 -outline-offset-3 hover:scale-105 active:scale-95",
        className
      )}
      style={{
        background: "linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)",
      }}
    >
      {label}
    </button>
  );
}
