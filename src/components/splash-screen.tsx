'use client';

const SplashScreen = () => {
  return (
    <div className="flex h-screen w-screen items-center justify-center bg-background fixed inset-0 z-50">
      <div className="relative">
        <h1 className="font-headline text-5xl md:text-7xl font-bold text-primary animate-pulse">
          JustCase
        </h1>
        <div className="absolute -bottom-2 right-0 h-1 w-full bg-accent animate-[widen_2s_ease-out_forwards]"></div>
      </div>
      <style jsx>{`
        @keyframes widen {
          0% {
            width: 0%;
            left: 50%;
            transform: translateX(-50%);
          }
          40% {
            width: 100%;
            left: 0;
            transform: translateX(0%);
          }
          100% {
            width: 100%;
            left: 0;
            transform: translateX(0%);
          }
        }
      `}</style>
    </div>
  );
};

export default SplashScreen;
