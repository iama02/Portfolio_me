import { cn } from '@/src/lib/utils';

interface LiveProjectButtonProps {
  label?: string;
  className?: string;
  link?: string;
}

export default function LiveProjectButton({
  label = "Live Project",
  className,
  link = "#",
}: LiveProjectButtonProps) {
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-block rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] font-medium uppercase tracking-widest transition-all duration-200",
        "px-8 py-3 sm:px-10 sm:py-3.5",
        "text-sm sm:text-base",
        "hover:bg-[#D7E2EA]/10 hover:scale-105 active:scale-95",
        className
      )}
    >
      {label}
    </a>
  );
}
