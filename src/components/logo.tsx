import { cn } from "@/lib/utils";

export const Logo = ({ className }: { className?: string }) => {
  const logoStyle = {
    background: 'linear-gradient(to bottom, #E5C27A, #C9A45F, #9B7A3A)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    color: 'transparent', // Fallback
  };

  return (
    <div className={cn("flex flex-col items-start leading-tight", className)}>
      <span
        className="font-headline font-bold text-3xl tracking-tighter" // tracking-tighter to bring J and C closer
        style={logoStyle}
      >
        JC
      </span>
      <span
        className="font-body font-medium text-[10px] tracking-wide -mt-1"
        style={logoStyle}
      >
        Justt Case
      </span>
    </div>
  );
};
