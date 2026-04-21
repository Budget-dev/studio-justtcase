'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function OldAdminPage() {
  const router = useRouter();
  useEffect(() => {
    router.replace('/justtcaseadmin');
  }, [router]);

  return (
    <div className="container mx-auto px-4 py-12 text-center">
      <p>Redirecting to the new admin panel...</p>
    </div>
  );
}
