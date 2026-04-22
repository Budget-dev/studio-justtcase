'use client';

import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";

export const Logo = ({ className, forceShowName = false }: { className?: string; forceShowName?: boolean }) => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const logoStyle = {
    background: 'linear-gradient(to right, #E5C27A, #C9A45F, #9B7A3A)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    color: 'transparent',
  };

  const nameClasses = cn(
    "font-headline font-semibold text-2xl ml-2",
    forceShowName ? "inline" : "hidden md:inline"
  );
  
  // Conditionally apply the style only after the component has mounted on the client
  // This ensures the logo is visible during server-rendering and initial client render.
  const style = isMounted ? logoStyle : {};

  return (
    <div className={cn("flex items-center", className)}>
      <div
        className="font-headline font-bold text-3xl tracking-tighter flex items-center text-accent"
        style={style}
      >
        <span className="relative" style={{ top: '-0.08em' }}>J</span>
        <span className="relative" style={{ top: '0.08em', marginLeft: '-0.25em' }}>C</span>
      </div>
      <span
        className={cn(nameClasses, 'text-accent')}
        style={style}
      >
        Justtcase
      </span>
    </div>
  );
};
