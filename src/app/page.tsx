'use client';
import { useState, useEffect } from 'react';
import SplashScreen from '@/components/splash-screen';
import HomePage from '@/components/home-page';

export default function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return loading ? <SplashScreen /> : <HomePage />;
}
