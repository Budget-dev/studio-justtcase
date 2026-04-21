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

  // Render the full logo only on the client after mounting.
  // This avoids hydration mismatch caused by the inline styles.
  if (!isMounted) {
    // Render a simple placeholder on the server to avoid hydration errors
    // and layout shift. The styling is simplified.
    return (
       <div className={cn("flex items-baseline space-x-2", className)}>
          <div className="font-headline font-bold text-3xl tracking-tighter flex items-center">
            <span>JC</span>
          </div>
          <span className="font-headline font-semibold text-2xl">
            Justtcase
          </span>
       </div>
    );
  }

  return (
    <div className={cn("flex items-baseline space-x-2", className)}>
      <div
        className="font-headline font-bold text-3xl tracking-tighter flex items-center"
        style={logoStyle}
      >
        <span className="relative" style={{ top: '-0.08em' }}>J</span>
        <span className="relative" style={{ top: '0.08em', marginLeft: '-0.25em' }}>C</span>
      </div>
      <span
        className="font-headline font-semibold text-2xl"
        style={logoStyle}
      >
        Justtcase
      </span>
    </div>
  );
};
