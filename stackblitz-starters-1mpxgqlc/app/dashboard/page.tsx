
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '../../lib/supabase';

export default function Dashboard() {
  const router = useRouter();
  const [checking, setChecking] = useState(true);
  const [userName, setUserName] = useState('');
  const [signingOut, setSigningOut] = useState(false);

  useEffect(() => {
    let mounted = true;

    async function checkUser() {
      const { data, error } = await supabase.auth.getUser();

      if (!mounted) return;

      if (error || !data.user) {
        router.replace('/login');
        return;
      }

      const name = data.user.user_metadata?.full_name;

      setUserName(
        typeof name === 'string' && name.trim()
          ? name
          : data.user.email ?? 'Student'
      );

      setChecking(false);
    }

    checkUser();

    return () => {
      mounted = false;
    };
  }, [router]);

  async function handleSignOut() {
    setSigningOut(true);

    const { error } = await supabase.auth.signOut();

    if (error) {
      setSigningOut(false);
      alert('Unable to sign out. Please try again.');
      return;
    }

    router.replace('/');
  }

  if (checking) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <p className="text-slate-500">Checking your account...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen p-8">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">
            Welcome, {userName}!
          </h1>

          <p className="text-slate-500 mt-3">
            Your personal Study Forge AI learning dashboard.
          </p>
        </div>

        <button
          onClick={handleSignOut}
          disabled={signingOut}
          className="btn-secondary"
        >
          {signingOut ? 'Signing out...' : 'Sign Out'}
        </button>
      </div>
    </main>
  );
}
