import { cn } from "@/lib/utils";

export const Logo = ({ className }: { className?: string }) => {
  const logoStyle = {
    background: 'linear-gradient(to right, #E5C27A, #C9A45F, #9B7A3A)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    color: 'transparent', // Fallback
  };

  return (
    <div className={cn("flex items-baseline space-x-2", className)}>
      <span
        className="font-headline font-bold text-3xl tracking-tighter"
        style={logoStyle}
      >
        JC
      </span>
      <span
        className="font-headline font-semibold text-2xl"
        style={logoStyle}
      >
        Justtcase
      </span>
    </div>
  );
};
