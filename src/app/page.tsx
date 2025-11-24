'use client';

import { useEffect } from 'react';  // Remove useLayoutEffect and useState if not needed elsewhere
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

export default function Home() {
  const router = useRouter();
  const { token } = useAuth();

  useEffect(() => {
    // Small delay to ensure auth context is initialized
    const timer = setTimeout(() => {
      if (token) {
        router.push('/timesheets');
      } else {
        router.push('/login');
      }
    }, 100);

    return () => clearTimeout(timer);
  }, [token, router]);

  return (
    <div className="d-flex justify-content-center align-items-center" style={{ height: '100vh' }}>
      <div className="text-center">
        <h2>Timesheet App</h2>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-2">Loading...</p>
      </div>
    </div>
  );
}