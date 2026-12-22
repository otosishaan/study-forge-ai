
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '../lib/supabase';

export default function GetStartedButton() {
  const router = useRouter();

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [checking, setChecking] = useState(true);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let mounted = true;

    async function checkLogin() {
      const { data } = await supabase.auth.getSession();

      if (mounted) {
        setIsLoggedIn(!!data.session);
        setChecking(false);
      }
    }

    checkLogin();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsLoggedIn(!!session);
      setChecking(false);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  async function handleClick() {
    setLoading(true);

    const { data, error } = await supabase.auth.getSession();

    setLoading(false);

    if (error || !data.session) {
      setIsLoggedIn(false);
      router.push('/login');
      return;
    }

    setIsLoggedIn(true);
    router.push('/dashboard');
  }

  return (
    <button
      onClick={handleClick}
      disabled={checking || loading}
      className="btn-primary text-sm"
    >
      {checking || loading
        ? 'Loading...'
        : isLoggedIn
          ? 'Go to Dashboard'
          : 'Get Started'}
    </button>
  );
}
