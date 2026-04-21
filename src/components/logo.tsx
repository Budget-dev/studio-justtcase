'use client';

import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";

export const Logo = ({ className }: { className?: string }) => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const logoStyle = {
    background: 'linear-gradient(to right, #E5C27A, #C9A45F, #9B7A3A)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    color: 'transparent', // Fallback
  };

  // On the server, and on initial client render, we render a simple version
  // to avoid hydration mismatch from the complex gradient styles.
  if (!isMounted) {
    return (
       <div className={cn("flex items-center", className)}>
          {/* Unstyled but structurally identical version */}
          <div className="font-headline font-bold text-3xl tracking-tighter flex items-center">
             <span className="relative" style={{ top: '-0.08em' }}>J</span>
             <span className="relative" style={{ top: '0.08em', marginLeft: '-0.25em' }}>C</span>
          </div>
          <span className="font-headline font-semibold text-2xl ml-2 hidden md:inline">
            Justtcase
          </span>
       </div>
    );
  }

  // After mounting on the client, we render the fully styled version.
  return (
    <div className={cn("flex items-center", className)}>
      <div
        className="font-headline font-bold text-3xl tracking-tighter flex items-center"
        style={logoStyle}
      >
        <span className="relative" style={{ top: '-0.08em' }}>J</span>
        <span className="relative" style={{ top: '0.08em', marginLeft: '-0.25em' }}>C</span>
      </div>
      <span
        className="font-headline font-semibold text-2xl ml-2 hidden md:inline"
        style={logoStyle}
      >
        Justtcase
      </span>
    </div>
  );
};
