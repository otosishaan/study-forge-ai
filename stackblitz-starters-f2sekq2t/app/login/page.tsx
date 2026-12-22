
'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '../../lib/supabase';

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError('');
    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    router.push('/dashboard');
  }

  return (
    <main className="min-h-screen flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-md">

        <div className="text-center mb-8">
          <Link href="/" className="inline-block">
            <h1 className="text-3xl font-bold">
              Study Forge <span className="text-blue-600">AI</span>
            </h1>
          </Link>

          <p className="text-slate-500 mt-3">
            Welcome back! Sign in to continue learning.
          </p>
        </div>

        <div className="sf-card p-8 rounded-3xl">
          <h2 className="text-2xl font-bold mb-2">Sign in</h2>

          <p className="text-slate-500 mb-7">
            Access your personal learning space.
          </p>

          <form onSubmit={handleLogin} className="space-y-5">

            <div>
              <label className="sf-label block mb-2">
                Email address
              </label>

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="sf-input"
                required
              />
            </div>

            <div>
              <label className="sf-label block mb-2">
                Password
              </label>

              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="sf-input"
                required
              />
            </div>

            <div className="text-right">
              <Link
                href="/forgot-password"
                className="text-sm text-blue-600 hover:underline"
              >
                Forgot password?
              </Link>
            </div>

            {error && (
              <p className="text-sm text-red-600 bg-red-50 p-3 rounded-lg">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>

          </form>

          <div className="border-t border-slate-100 mt-7 pt-6 text-center">
            <p className="text-sm text-slate-500">
              Don't have an account?{' '}
              <Link
                href="/signup"
                className="text-blue-600 font-semibold hover:underline"
              >
                Create one
              </Link>
            </p>
          </div>
        </div>

        <div className="text-center mt-7">
          <Link href="/" className="text-sm text-slate-400 hover:text-blue-600">
            ← Back to homepage
          </Link>
        </div>

      </div>
    </main>
  );
}
