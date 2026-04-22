'use client';

import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";

export const Logo = ({ className, forceShowName = false }: { className?: string; forceShowName?: boolean }) => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const nameClasses = cn(
    "font-headline font-semibold text-2xl ml-2",
    forceShowName ? "inline" : "hidden md:inline"
  );
  
  // On the server, and on the initial client render, the text will have the 'text-accent' color.
  // After hydration, the 'text-gradient' class will be applied, which overrides the color.
  const logoClasses = cn(
    'text-accent',
    isMounted && 'text-gradient'
  );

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
