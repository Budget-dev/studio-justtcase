'use client';

import { cn } from "@/lib/utils";

export const Logo = ({ className, forceShowName = false }: { className?: string; forceShowName?: boolean }) => {
  
  const nameClasses = cn(
    "font-headline font-semibold text-2xl ml-2",
    forceShowName ? "inline" : "hidden md:inline"
  );
  
  const logoClasses = "text-accent";

  return (
    <div className={cn("flex items-center", className)}>
      <div
        className={cn(
            "font-headline font-bold text-3xl tracking-tighter flex items-center",
            logoClasses
        )}
      >
        <span className="relative" style={{ top: '-0.08em' }}>J</span>
        <span className="relative" style={{ top: '0.08em', marginLeft: '-0.25em' }}>C</span>
      </div>
      <span
        className={cn(nameClasses, logoClasses)}
      >
        Justtcase
      </span>
    </div>
  );
};
